'use client'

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
}

type ChatMessagesProps = {
    messages: Message[]
    isTyping?: boolean
    onSuggestionSelect?: (suggestion: string) => void
}

export const ChatMessages = ({
    messages,
    isTyping = false,
    onSuggestionSelect
}: ChatMessagesProps) => (
    <div className={'flex-1 overflow-y-auto p-4 md:p-6'}>
        <div className={'mx-auto max-w-3xl space-y-6'}>
            {messages.map((message, index) => (
                <div
                    key={message.id}
                    className={cn(
                        'flex gap-3',
                        message.role === 'user'
                            ? 'flex-row-reverse'
                            : 'flex-row'
                    )}
                >
                    <MessageAvatar role={message.role}/>

                    <MessageBubble
                        role={message.role}
                        content={message.content}
                        timestamp={message.timestamp}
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
