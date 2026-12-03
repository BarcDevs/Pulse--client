'use client'

import { ChatMessageShell } from '@/components/shared/chat/ChatMessageShell'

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
    <ChatMessageShell
        speaker={role}
        avatar={<MessageAvatar role={role}/>}
    >
        <MessageBubble
            role={role}
            content={content}
            timestamp={timestamp}
            suggestions={suggestions}
            fallbackUsed={fallbackUsed}
            onSuggestionSelect={onSuggestionSelect}
        />
    </ChatMessageShell>
)
