import type { ChatMessage } from '@/types/chat'

// A reply that has not produced any text (still streaming, or failed) shows as
// the typing indicator or the error line, not as an empty bubble
export const toDisplayMessages = (
    messages: ChatMessage[],
    locale: string
) => messages
    .filter((message) => !(
        message.role === 'assistant'
        && (message.status === 'streaming' || message.status === 'failed')
        && !message.content
    ))
    .map((message) => ({
        id: message.id,
        role: message.role,
        content: message.content,
        suggestions: message.suggestions ?? undefined,
        fallbackUsed: message.fallbackUsed,
        isSummary: message.isSummary,
        timestamp: new Date(message.createdAt).toLocaleTimeString(
            locale,
            {
                hour: '2-digit',
                minute: '2-digit'
            }
        )
    }))
