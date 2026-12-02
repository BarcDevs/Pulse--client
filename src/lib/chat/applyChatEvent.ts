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
// the last applied seq is dropped, so a duplicate never doubles the text.
export const applyChatEvent = (
    messages: ChatMessage[],
    event: ChatSocketEvent,
    seqByMessage: Map<string, number>
): ChatMessage[] => {
    const lastSeq = seqByMessage.get(event.message_id) ?? -1

    if (event.type === 'message.delta' && event.seq <= lastSeq)
        return messages

    seqByMessage.set(event.message_id, event.seq)

    const status = statusByType[event.type]
    const existing = messages.find(({ id }) => id === event.message_id)

    if (!existing) {
        return [
            ...messages,
            {
                id: event.message_id,
                role: 'assistant',
                content: nextContent(event, ''),
                status,
                createdAt: new Date().toISOString(),
                suggestions: event.data.suggestions
            }
        ]
    }

    return messages.map((message) => message.id === event.message_id
        ? {
            ...message,
            content: nextContent(event, message.content),
            status,
            suggestions: event.data.suggestions ?? message.suggestions
        }
        : message)
}
