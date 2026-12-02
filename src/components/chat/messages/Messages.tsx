'use client'

import {
    ReactNode,
    useEffect,
    useRef
} from 'react'

import { cn } from '@/lib/utils'

import { MessageAvatar } from './MessageAvatar'
import { MessageBubble } from './MessageBubble'
import { TypingIndicator } from './TypingIndicator'

type Message = {
    id: string
    role: 'user' | 'assistant'
    content: string
    timestamp: string
    suggestions?: string[]
    fallbackUsed?: boolean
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
    const endRef = useRef<HTMLDivElement>(null)

    // The page scrolls, not this list: keep the newest message above the docked input
    const lastContent = messages.at(-1)?.content

    useEffect(() => {
        if (messages.length > 0 || isTyping)
            endRef.current?.scrollIntoView({ block: 'end' })
    }, [messages.length, lastContent, isTyping])

    return (
    <div className={'flex flex-1 flex-col p-4 md:p-6'}>
        {messages.length === 0 && !isTyping && emptyState}
        <div className={'mx-auto w-full max-w-3xl space-y-6'}>
            {messages.map((message, index) => (
                <div
                    key={message.id}
                    className={cn(
                        'flex gap-3',
                        // The user's bubble sits at the start side of the language, Spark's at the end
                        message.role === 'user'
                            ? 'flex-row'
                            : 'flex-row-reverse'
                    )}
                >
                    <MessageAvatar role={message.role}/>

                    <MessageBubble
                        role={message.role}
                        content={message.content}
                        timestamp={message.timestamp}
                        fallbackUsed={message.fallbackUsed}
                        suggestions={index === messages.length - 1
                            ? message.suggestions
                            : undefined}
                        onSuggestionSelect={onSuggestionSelect}
                    />
                </div>
            ))}

            {isTyping
                && <TypingIndicator/>
            }
            <div ref={endRef} className={'scroll-mb-48'}/>
        </div>
    </div>
    )
}
