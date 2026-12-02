'use client'

import { useState } from 'react'

import {
    useLocale,
    useTranslations
} from 'next-intl'

import { useQueryClient } from '@tanstack/react-query'

import { useChatConversations } from '@/hooks/queries/useChatConversations'
import { useChat } from '@/hooks/useChat'

import { addChatAttachments } from '@/lib/chat/attachments'

import {
    CHAT_MESSAGE_MAX_LENGTH,
    CHAT_SUGGESTIONS_MAX_MESSAGES
} from '@/constants/chat'
import { chatQueryKeys } from '@/constants/queryKeys'

import { FEATURES } from '@/config/features'

import { chatLocales } from '@/locales/chatLocales'

import { ChatInput } from './inputs/Input'
import { ChatMessages } from './messages/Messages'
import { ChatPanel } from './ChatPanel'

export const ChatPageContent = () => {
    const t = useTranslations()
    const locale = useLocale()
    const {
        conversationId,
        messages,
        isSending,
        isWaitingForReply,
        hasError,
        send,
        startNewChat,
        openConversation
    } = useChat()
    const queryClient = useQueryClient()
    const { conversations } = useChatConversations()
    const [inputValue, setInputValue] = useState('')
    const [attachments, setAttachments] = useState<File[]>([])
    const [attachmentsInvalid, setAttachmentsInvalid] = useState(false)

    const handleAttach = (incoming: File[]) => {
        const result = addChatAttachments(attachments, incoming)

        setAttachments(result.files)
        setAttachmentsInvalid(result.hasRejected)
    }

    const handleRemoveAttachment = (index: number) => {
        setAttachments((previous) => previous.filter((_, i) => i !== index))
        setAttachmentsInvalid(false)
    }

    const sendContent = (text: string) => {
        const content = text.trim()

        if (!content || isSending || content.length > CHAT_MESSAGE_MAX_LENGTH)
            return

        setInputValue('')
        send(content)
            .then(() => queryClient.invalidateQueries({ queryKey: chatQueryKeys.conversations }))
            .catch(() => undefined)
    }

    const handleNewChat = () => {
        setInputValue('')
        startNewChat()
    }

    const handleOpenChat = (id: string) => {
        setInputValue('')
        openConversation(id).catch(() => undefined)
    }

    const displayMessages = messages.map((message) => ({
        id: message.id,
        role: message.role,
        content: message.content,
        suggestions: message.suggestions ?? undefined,
        timestamp: new Date(message.createdAt).toLocaleTimeString(
            locale,
            {
                hour: '2-digit',
                minute: '2-digit'
            }
        )
    }))

    return (
        <div className={'flex min-h-[calc(100dvh-9rem)] lg:h-[calc(100vh-4rem)]'}>
            <div className={'flex-1 flex flex-col'}>
                <ChatMessages
                    messages={displayMessages}
                    isTyping={isWaitingForReply}
                    onSuggestionSelect={sendContent}
                />

                {(hasError || attachmentsInvalid)
                    && <p
                        role={'alert'}
                        className={'px-4 pb-2 text-center text-sm text-destructive'}
                    >
                        {t(hasError
                            ? chatLocales.errors.generic
                            : chatLocales.errors.attachmentInvalid)}
                    </p>
                }

                <ChatInput
                    value={inputValue}
                    showSuggestions={messages.length < CHAT_SUGGESTIONS_MAX_MESSAGES}
                    attachments={attachments}
                    onAttachAction={FEATURES.chatAttachments
                        ? handleAttach
                        : undefined}
                    onRemoveAttachmentAction={handleRemoveAttachment}
                    onSuggestionAction={sendContent}
                    onChangeAction={setInputValue}
                    onSendAction={() => sendContent(inputValue)}
                />
            </div>

            <ChatPanel
                conversations={conversations}
                activeConversationId={conversationId}
                onNewChatAction={handleNewChat}
                onOpenChatAction={handleOpenChat}
            />
        </div>
    )
}
