import type { ChatMessage } from '@/types/chat'

import {
    CHAT_HISTORY_MAX_PAGES,
    CHAT_HISTORY_PAGE_SIZE
} from '@/constants/chat'

import { fetchChatMessages } from '@/api/chat'

// The whole conversation, oldest first: the server pages it, so follow the cursor
export const loadChatMessages = async (
    conversationId: string
): Promise<ChatMessage[]> => {
    const messages: ChatMessage[] = []
    let cursor: string | undefined

    for (let page = 0; page < CHAT_HISTORY_MAX_PAGES; page++) {
        const result = await fetchChatMessages(
            conversationId,
            cursor,
            CHAT_HISTORY_PAGE_SIZE
        )

        messages.push(...result.items)

        if (!result.nextCursor)
            break

        cursor = result.nextCursor
    }

    return messages
}
