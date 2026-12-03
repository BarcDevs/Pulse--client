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

const PINNED_DISTANCE_PX = 80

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
    const listRef = useRef<HTMLDivElement>(null)
    const isPinnedRef = useRef(true)

    const lastMessage = messages.at(-1)
    const lastContent = lastMessage?.content
    const isOwnMessageLast = lastMessage?.role === 'user'

    const handleScroll = () => {
        const list = listRef.current

        if (list)
            isPinnedRef.current = list.scrollHeight - list.scrollTop - list.clientHeight < PINNED_DISTANCE_PX
    }

    // Stay at the newest message until the reader scrolls up; sending always jumps back down
    useEffect(() => {
        const list = listRef.current

        if (!list || (!isPinnedRef.current && !isOwnMessageLast))
            return

        isPinnedRef.current = true
        list.scrollTop = list.scrollHeight
    }, [messages.length, lastContent, isTyping, isOwnMessageLast])

    return (
    <div
        ref={listRef}
        onScroll={handleScroll}
        className={'flex min-h-0 flex-1 flex-col overflow-y-auto p-4 md:p-6'}
    >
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
        </div>
    </div>
    )
}
