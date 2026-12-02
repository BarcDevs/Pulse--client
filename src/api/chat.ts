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

export const fetchChatMessages = async (
    conversationId: string
): Promise<ChatPage<ChatMessage>> => {
    const { data } = await api.get<Response<ChatPage<ChatMessage>>>(
        ENDPOINTS.chat.conversationMessages(conversationId)
    )

    return data.data
}
