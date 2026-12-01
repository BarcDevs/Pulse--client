'use client'

import { useState } from 'react'

import {
    useLocale,
    useTranslations
} from 'next-intl'

import { useChat } from '@/hooks/useChat'

import {
    CHAT_MESSAGE_MAX_LENGTH,
    CHAT_SUGGESTIONS_MAX_MESSAGES
} from '@/constants/chat'

import { chatLocales } from '@/locales/chatLocales'

import { ChatInput } from './inputs/Input'
import { ChatMessages } from './messages/Messages'
import { ChatPanel } from './ChatPanel'

export const ChatPageContent = () => {
    const t = useTranslations()
    const locale = useLocale()
    const {
        messages,
        isSending,
        isWaitingForReply,
        hasError,
        send
    } = useChat()
    const [inputValue, setInputValue] = useState('')

    const sendContent = (text: string) => {
        const content = text.trim()

        if (!content || isSending || content.length > CHAT_MESSAGE_MAX_LENGTH)
            return

        setInputValue('')
        send(content).catch(() => undefined)
    }

    const displayMessages = messages.map((message) => ({
        id: message.id,
        role: message.role,
        content: message.content,
        suggestions: message.suggestions,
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

                {hasError
                    && <p
                        role={'alert'}
                        className={'px-4 pb-2 text-center text-sm text-destructive'}
                    >
                        {t(chatLocales.errors.generic)}
                    </p>
                }

                <ChatInput
                    value={inputValue}
                    showSuggestions={messages.length < CHAT_SUGGESTIONS_MAX_MESSAGES}
                    onSuggestionAction={sendContent}
                    onChangeAction={setInputValue}
                    onSendAction={() => sendContent(inputValue)}
                />
            </div>

            <ChatPanel/>
        </div>
    )
}
