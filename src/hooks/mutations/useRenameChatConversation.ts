import {
    useMutation,
    useQueryClient
} from '@tanstack/react-query'

import { chatQueryKeys } from '@/constants/queryKeys'

import { renameChatConversation } from '@/api/chat'

export const useRenameChatConversation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            id,
            title
        }: { id: string, title: string }) => renameChatConversation(id, title),
        onSuccess: () => queryClient.invalidateQueries({
            queryKey: chatQueryKeys.conversations
        })
    })
}
