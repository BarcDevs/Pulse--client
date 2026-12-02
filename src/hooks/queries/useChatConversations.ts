import { useQueryWithError } from '@/hooks/useQueryWithError'

import { chatQueryKeys } from '@/constants/queryKeys'
import { minuteInMs } from '@/constants/time'

import { fetchChatConversations } from '@/api/chat'

export const useChatConversations = () => {
    const {
        data: page,
        isLoading
    } = useQueryWithError({
        queryKey: chatQueryKeys.conversations,
        queryFn: () => fetchChatConversations(),
        staleTime: minuteInMs,
        retry: false
    })

    return {
        conversations: page?.items ?? [],
        isLoading
    }
}
