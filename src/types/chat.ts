export type ChatLocale = 'he' | 'en'

export type ChatMessageStatus
    = 'complete' | 'streaming' | 'failed' | 'blocked'

export type ChatMessage = {
    id: string
    role: 'user' | 'assistant'
    content: string
    status: ChatMessageStatus
    createdAt: string
    // Up to 3 quick replies; stored messages carry null when there are none
    suggestions?: string[] | null
    // true when the fallback model wrote this reply because the main one failed
    fallbackUsed?: boolean
    // true on the opening message of a chat that continues an older one
    isSummary?: boolean
    // Client only: the seq of the last socket event folded into this message
    lastSeq?: number
}

export type ChatConversation = {
    id: string
    title: string
    updatedAt: string
    // The language the chat started in; replies stay in it
    locale?: ChatLocale
}

export type ChatPage<T> = {
    items: T[]
    nextCursor: string | null
}

export type ChatAccepted = {
    conversationId: string
    messageId: string
    status: 'accepted'
}

export type ChatSocketEventType
    = 'message.delta'
    | 'message.complete'
    | 'message.failed'
    | 'message.blocked'

export type ChatSocketEvent = {
    type: ChatSocketEventType
    conversation_id: string
    message_id: string
    request_id: string
    seq: number
    data: {
        text?: string
        code?: string
        reason?: string
        suggestions?: string[]
        fallback_used?: boolean
    }
}
