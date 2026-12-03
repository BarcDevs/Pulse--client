import type {
    ChatMessage,
    ChatSocketEvent
} from '@/types/chat'

const statusByType = {
    'message.delta': 'streaming',
    'message.complete': 'complete',
    'message.failed': 'failed',
    'message.blocked': 'blocked'
} as const

const nextContent = (
    event: ChatSocketEvent,
    previous: string
): string => {
    const text = event.data.text ?? ''

    if (event.type === 'message.delta')
        return previous + text

    return event.type === 'message.failed' ? previous : text
}

// Folds one socket event into the message list. A delta that is not newer than
// the last applied seq is dropped, so a duplicate never doubles the text. Pure:
// the seq lives on the message, because React may run a state updater twice.
export const applyChatEvent = (
    messages: ChatMessage[],
    event: ChatSocketEvent
): ChatMessage[] => {
    const status = statusByType[event.type]
    const existing = messages.find(({ id }) => id === event.message_id)

    if (
        event.type === 'message.delta'
        && existing
        && event.seq <= (existing.lastSeq ?? -1)
    )
        return messages

    if (!existing) {
        return [
            ...messages,
            {
                id: event.message_id,
                role: 'assistant',
                content: nextContent(event, ''),
                status,
                createdAt: new Date().toISOString(),
                suggestions: event.data.suggestions,
                fallbackUsed: event.data.fallback_used,
                lastSeq: event.seq
            }
        ]
    }

    return messages.map((message) => message.id === event.message_id
        ? {
            ...message,
            content: nextContent(event, message.content),
            status,
            suggestions: event.data.suggestions ?? message.suggestions,
            fallbackUsed: event.data.fallback_used ?? message.fallbackUsed,
            lastSeq: event.seq
        }
        : message)
}
