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
import { loadChatMessages } from '@/lib/chat/loadChatMessages'
import { isTermsRequiredError } from '@/lib/errors'

import {
    CHAT_REPLY_POLL_MS,
    CHAT_REPLY_TIMEOUT_MS,
    CHAT_SOCKET_RECONNECT_MS
} from '@/constants/chat'

import config from '@/config'

import { sendChatMessage } from '@/api/chat'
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
    // Only a message sent in this session is awaited: an opened old conversation
    // may end with a user message whose reply never came, and must not look busy
    const [isAwaitingReply, setIsAwaitingReply] = useState(false)
    const [conversationId, setConversationId] = useState<string | null>(null)
    const conversationIdRef = useRef<string | null>(null)

    const activateConversation = useCallback((id: string | null) => {
        conversationIdRef.current = id
        setConversationId(id)
    }, [])

    // Pub/Sub is at-most-once: after a (re)connect, reload the stored state.
    const recover = useCallback(async (onlyWhenFinished = false) => {
        const conversationId = conversationIdRef.current

        if (!conversationId)
            return

        const stored = await loadChatMessages(conversationId)

        // While polling, keep what the socket already showed until the reply is done
        if (onlyWhenFinished && stored.at(-1)?.status === 'streaming')
            return

        if (conversationIdRef.current !== conversationId)
            return

        setMessages(stored)

        // A reply the server gave up on (for example one the reaper failed) is an error here too
        if (onlyWhenFinished && stored.at(-1)?.status === 'failed')
            setHasError(true)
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

                setMessages((previous) => applyChatEvent(previous, event))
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

    const lastMessage = messages.at(-1)
    // A stored reply that has not started streaming here (for example after the
    // socket reconnected and the page was reloaded) is still being waited for
    const isEmptyStreamingReply = lastMessage?.role === 'assistant'
        && lastMessage.status === 'streaming'
        && !lastMessage.content

    const isWaitingForReply = !hasError
        && ((isAwaitingReply && lastMessage?.role === 'user') || isEmptyStreamingReply)

    // Pub/Sub is at-most-once: events sent while the socket was down are gone,
    // so ask the server until that reply is finished
    useEffect(() => {
        // Stops with the reply timeout, which turns on the error state
        if (!isEmptyStreamingReply || hasError)
            return undefined

        const timer = setInterval(() => {
            recover(true).catch(() => undefined)
        }, CHAT_REPLY_POLL_MS)

        return () => clearInterval(timer)
    }, [isEmptyStreamingReply, hasError, recover])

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
        setIsAwaitingReply(true)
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
        } catch (error) {
            setMessages((previous) => previous.filter(
                (message) => message.id !== pendingId
            ))
            // A terms refusal is explained by the global notice
            setHasError(!isTermsRequiredError(error))

            return false
        } finally {
            setIsSending(false)
        }
    }

    const startNewChat = () => {
        setIsAwaitingReply(false)
        activateConversation(null)
        setMessages([])
        setHasError(false)
    }

    const openConversation = async (id: string) => {
        setIsAwaitingReply(false)
        activateConversation(id)
        setMessages([])
        setHasError(false)

        try {
            const stored = await loadChatMessages(id)

            // The user may have switched to another conversation meanwhile
            if (conversationIdRef.current === id)
                setMessages(stored)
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
