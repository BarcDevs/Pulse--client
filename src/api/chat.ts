import type {
    ChatAccepted,
    ChatConversation,
    ChatLocale,
    ChatMessage,
    ChatPage
} from '@/types/chat'
import type { Response } from '@/types/responses'

import { api } from '@/api/index'
import { ENDPOINTS } from '@/api/routes'

export const sendChatMessage = async (
    content: string,
    locale: ChatLocale,
    conversationId: string | null
): Promise<ChatAccepted> => {
    const { data } = await api.post<Response<ChatAccepted>>(
        ENDPOINTS.chat.messages,
        {
            conversationId,
            content,
            locale
        }
    )

    return data.data
}

export const fetchChatConversations = async (
    limit?: number
): Promise<ChatPage<ChatConversation>> => {
    const { data } = await api.get<Response<ChatPage<ChatConversation>>>(
        ENDPOINTS.chat.conversations,
        { params: { limit } }
    )

    return data.data
}

// The server lists messages oldest first, a page at a time
export const fetchChatMessages = async (
    conversationId: string,
    cursor?: string,
    limit?: number
): Promise<ChatPage<ChatMessage>> => {
    const { data } = await api.get<Response<ChatPage<ChatMessage>>>(
        ENDPOINTS.chat.conversationMessages(conversationId),
        { params: { cursor, limit } }
    )

    return data.data
}

export const renameChatConversation = async (
    conversationId: string,
    title: string
): Promise<ChatConversation> => {
    const { data } = await api.patch<Response<ChatConversation>>(
        ENDPOINTS.chat.conversation(conversationId),
        { title }
    )

    return data.data
}

// Opens a new chat in the given language, starting from a summary of this one
export const continueChatConversation = async (
    conversationId: string,
    locale: ChatLocale
): Promise<ChatConversation> => {
    const { data } = await api.post<Response<ChatConversation>>(
        ENDPOINTS.chat.continueConversation(conversationId),
        { locale }
    )

    return data.data
}

export const deleteChatConversation = async (
    conversationId: string
): Promise<void> => {
    await api.delete(ENDPOINTS.chat.conversation(conversationId))
}
