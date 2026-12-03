'use client'

import { ChatMessageShell } from '@/components/shared/chat/ChatMessageShell'

import { cn } from '@/lib/utils'

import { MessageSuggestions } from '../suggestions/MessageSuggestions'

import { MessageAvatar } from './MessageAvatar'
import { MessageBubble } from './MessageBubble'

type ChatMessageRowProps = {
    role: 'user' | 'assistant'
    content: string
    timestamp: string
    suggestions?: string[]
    fallbackUsed?: boolean
    onSuggestionSelect?: (suggestion: string) => void
}

export const ChatMessageRow = ({
    role,
    content,
    timestamp,
    suggestions,
    fallbackUsed,
    onSuggestionSelect
}: ChatMessageRowProps) => (
    <div
        className={cn(
            'flex flex-col gap-1.5',
            role === 'user'
                ? 'items-start'
                : 'items-end'
        )}
    >
        <ChatMessageShell
            speaker={role}
            avatar={<MessageAvatar role={role}/>}
            className={'max-w-[92%] md:max-w-[78%]'}
        >
            <MessageBubble
                role={role}
                content={content}
                timestamp={timestamp}
                fallbackUsed={fallbackUsed}
            />
        </ChatMessageShell>

        {suggestions
            && <MessageSuggestions
                suggestions={suggestions}
                onSelect={onSuggestionSelect}
            />
        }
    </div>
)
