'use client'

import { ReactNode } from 'react'

import { useTranslations } from 'next-intl'

import {
    MessageScroller,
    MessageScrollerContent,
    MessageScrollerItem,
    MessageScrollerProvider,
    MessageScrollerViewport
} from '@/components/ui/message-scroller'

import { chatLocales } from '@/locales/chatLocales'

import { ChatMessageRow } from './ChatMessageRow'
import { ChatSummary } from './ChatSummary'
import { ScrollToLatestButton } from './ScrollToLatestButton'
import { ScrollToSentMessage } from './ScrollToSentMessage'
import { TypingIndicator } from './TypingIndicator'

type Message = {
    id: string
    role: 'user' | 'assistant'
    content: string
    timestamp: string
    suggestions?: string[]
    fallbackUsed?: boolean
    isSummary?: boolean
}

type ChatMessagesProps = {
    messages: Message[]
    isTyping?: boolean
    emptyState?: ReactNode
    onSuggestionSelect?: (suggestion: string) => void
}

export const ChatMessages = ({
    messages,
    isTyping = false,
    emptyState,
    onSuggestionSelect
}: ChatMessagesProps) => {
    const t = useTranslations()

    if (messages.length === 0 && !isTyping)
        return (
            <div className={'flex min-h-0 flex-1 flex-col overflow-y-auto p-4 md:p-6'}>
                {emptyState}
            </div>
        )

    return (
        <MessageScrollerProvider autoScroll>
            <ScrollToSentMessage
                messageId={messages.findLast((message) => message.role === 'user')?.id}
            />
            <MessageScroller className={'flex-1'}>
                <MessageScrollerViewport
                    aria-label={t(chatLocales.pageTitle)}
                    className={'p-4 md:p-6'}
                >
                    <MessageScrollerContent className={'mx-auto w-full max-w-3xl gap-6'}>
                        {messages.map((message, index) => (
                            <MessageScrollerItem
                                key={message.id}
                                messageId={message.id}
                            >
                                {message.isSummary ? (
                                    <ChatSummary content={message.content}/>
                                ) : (
                                    <ChatMessageRow
                                        role={message.role}
                                        content={message.content}
                                        timestamp={message.timestamp}
                                        fallbackUsed={message.fallbackUsed}
                                        suggestions={index === messages.length - 1
                                            ? message.suggestions
                                            : undefined}
                                        onSuggestionSelect={onSuggestionSelect}
                                    />
                                )}
                            </MessageScrollerItem>
                        ))}

                        {isTyping && (
                            <MessageScrollerItem messageId={'typing'}>
                                <TypingIndicator/>
                            </MessageScrollerItem>
                        )}
                    </MessageScrollerContent>
                </MessageScrollerViewport>
                <ScrollToLatestButton/>
            </MessageScroller>
        </MessageScrollerProvider>
    )
}
