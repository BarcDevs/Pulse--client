'use client'

import {
    useCallback,
    useEffect,
    useRef,
    useState
} from 'react'

import { useLocale } from 'next-intl'

import type {
    ChatMessage,
    ChatSocketEvent
} from '@/types/chat'

import { applyChatEvent } from '@/lib/chat/applyChatEvent'

import {
    CHAT_REPLY_TIMEOUT_MS,
    CHAT_SOCKET_RECONNECT_MS
} from '@/constants/chat'

import config from '@/config'

import {
    fetchChatMessages,
    sendChatMessage
} from '@/api/chat'
import { ENDPOINTS } from '@/api/routes'

const buildSocketUrl = () => {
    const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws'

    return `${protocol}://${window.location.host}/api/${config.serverApiVersion}${ENDPOINTS.chat.socket}`
}

const parseEvent = (raw: string): ChatSocketEvent | null => {
    try {
        return JSON.parse(raw) as ChatSocketEvent
    } catch {
        return null
    }
}

export const useChat = () => {
    const chatLocale = useLocale().startsWith('he') ? 'he' : 'en'
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [isSending, setIsSending] = useState(false)
    const [hasError, setHasError] = useState(false)
    const [conversationId, setConversationId] = useState<string | null>(null)
    const conversationIdRef = useRef<string | null>(null)
    const seqByMessageRef = useRef(new Map<string, number>())

    const activateConversation = useCallback((id: string | null) => {
        conversationIdRef.current = id
        setConversationId(id)
    }, [])

    // Pub/Sub is at-most-once: after a (re)connect, reload the stored state.
    const recover = useCallback(async () => {
        const conversationId = conversationIdRef.current

        if (!conversationId)
            return

        const page = await fetchChatMessages(conversationId)

        setMessages([...page.items].reverse())
    }, [])

    useEffect(() => {
        let socket: WebSocket | null = null
        let timer: ReturnType<typeof setTimeout> | undefined
        let closed = false

        const connect = () => {
            socket = new WebSocket(buildSocketUrl())

            socket.onopen = () => {
                recover().catch(() => setHasError(true))
            }

            socket.onmessage = ({ data }) => {
                const event = parseEvent(String(data))

                const currentId = conversationIdRef.current

                // currentId is still null while the first reply of a new
                // conversation races the POST response.
                if (!event || (currentId && event.conversation_id !== currentId))
                    return

                activateConversation(event.conversation_id)

                if (event.type === 'message.failed')
                    setHasError(true)

                setMessages((previous) => applyChatEvent(
                    previous,
                    event,
                    seqByMessageRef.current
                ))
            }

            socket.onclose = () => {
                if (!closed)
                    timer = setTimeout(connect, CHAT_SOCKET_RECONNECT_MS)
            }
        }

        connect()

        return () => {
            closed = true
            clearTimeout(timer)
            socket?.close()
        }
    }, [recover, activateConversation])

    const isWaitingForReply = !hasError
        && messages.at(-1)?.role === 'user'

    useEffect(() => {
        if (!isWaitingForReply)
            return undefined

        const timer = setTimeout(
            () => setHasError(true),
            CHAT_REPLY_TIMEOUT_MS
        )

        return () => clearTimeout(timer)
    }, [isWaitingForReply, messages.length])

    // Optimistic: the message is on screen the moment it is sent, the server
    // round trip happens behind it. Resolves false when the send failed.
    const send = async (content: string): Promise<boolean> => {
        const pendingId = `pending-${crypto.randomUUID()}`

        setHasError(false)
        setIsSending(true)
        setMessages((previous) => [
            ...previous,
            {
                id: pendingId,
                role: 'user',
                content,
                status: 'complete',
                createdAt: new Date().toISOString()
            }
        ])

        try {
            const accepted = await sendChatMessage(
                content,
                chatLocale,
                conversationIdRef.current
            )

            activateConversation(accepted.conversationId)
            setMessages((previous) => previous.map((message) => (
                message.id === pendingId
                    ? { ...message, id: accepted.messageId }
                    : message
            )))

            return true
        } catch {
            setMessages((previous) => previous.filter(
                (message) => message.id !== pendingId
            ))
            setHasError(true)

            return false
        } finally {
            setIsSending(false)
        }
    }

    const startNewChat = () => {
        activateConversation(null)
        seqByMessageRef.current.clear()
        setMessages([])
        setHasError(false)
    }

    const openConversation = async (id: string) => {
        activateConversation(id)
        seqByMessageRef.current.clear()
        setMessages([])
        setHasError(false)

        try {
            const page = await fetchChatMessages(id)

            // The user may have switched to another conversation meanwhile
            if (conversationIdRef.current === id)
                setMessages([...page.items].reverse())
        } catch {
            setHasError(true)
        }
    }

    return {
        conversationId,
        messages,
        isSending,
        isWaitingForReply,
        hasError,
        send,
        startNewChat,
        openConversation
    }
}
