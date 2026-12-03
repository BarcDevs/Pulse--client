import {
    useMutation,
    useQueryClient
} from '@tanstack/react-query'

import { chatQueryKeys } from '@/constants/queryKeys'

import { deleteChatConversation } from '@/api/chat'

export const useDeleteChatConversation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteChatConversation,
        onSuccess: () => queryClient.invalidateQueries({
            queryKey: chatQueryKeys.conversations
        })
    })
}
