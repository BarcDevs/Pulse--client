'use client'

import { useState } from 'react'

import {
    useLocale,
    useTranslations
} from 'next-intl'

import { useQueryClient } from '@tanstack/react-query'

import { Button } from '@/components/shared/buttons/Button'

import { useChatConversations } from '@/hooks/queries/useChatConversations'
import { useChat } from '@/hooks/useChat'

import { addChatAttachments } from '@/lib/chat/attachments'

import { CHAT_MESSAGE_MAX_LENGTH } from '@/constants/chat'
import { chatQueryKeys } from '@/constants/queryKeys'

import { FEATURES } from '@/config/features'

import { useAuth } from '@/context/AuthContext'

import { chatLocales } from '@/locales/chatLocales'

import { ChatHistoryDrawer } from './history/ChatHistoryDrawer'
import { ChatInput } from './inputs/Input'
import { ChatWelcome } from './messages/ChatWelcome'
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
    const { user } = useAuth()
    const queryClient = useQueryClient()
    const {
        conversations,
        isLoading: isLoadingConversations
    } = useChatConversations()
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
            .then((isSent) => {
                if (isSent)
                    return queryClient.invalidateQueries({ queryKey: chatQueryKeys.conversations })

                // Give the text back so nothing the user typed is lost
                setInputValue((current) => current || content)

                return undefined
            })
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

    // A reply that has not produced any text yet shows as the typing indicator, not an empty bubble
    const displayMessages = messages
        .filter((message) => !(message.role === 'assistant'
            && message.status === 'streaming'
            && !message.content))
        .map((message) => ({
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
        <div className={'flex min-h-[calc(100dvh-9rem)] md:min-h-[calc(100dvh-4rem)]'}>
            <div className={'flex min-w-0 flex-1 flex-col'}>
                {conversations.length > 0 && (
                    <div className={'flex justify-end px-4 pt-2.5 md:px-6 lg:hidden'}>
                        <Button
                            variant={'secondary'}
                            size={'xs'}
                            className={'rounded-full text-primary'}
                            onClick={handleNewChat}
                        >
                            {t(chatLocales.sidebar.newChat)}
                        </Button>
                    </div>
                )}
                <ChatMessages
                    messages={displayMessages}
                    isTyping={isWaitingForReply}
                    emptyState={<ChatWelcome name={user?.firstName ?? ''}/>}
                    onSuggestionSelect={sendContent}
                />

                {/* Docked to the bottom of the screen, whatever banner or header is above */}
                <div className={'sticky bottom-20 z-10 bg-surface-card md:bottom-0'}>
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
                    showSuggestions={messages.length === 0}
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
            </div>

            <ChatHistoryDrawer
                conversations={conversations}
                isLoading={isLoadingConversations}
                activeConversationId={conversationId}
                onNewChatAction={handleNewChat}
                onOpenChatAction={handleOpenChat}
            />

            <ChatPanel
                conversations={conversations}
                isLoading={isLoadingConversations}
                activeConversationId={conversationId}
                onNewChatAction={handleNewChat}
                onOpenChatAction={handleOpenChat}
            />
        </div>
    )
}
