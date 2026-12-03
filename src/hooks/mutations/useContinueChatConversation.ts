import {
    useMutation,
    useQueryClient
} from '@tanstack/react-query'

import type { ChatLocale } from '@/types/chat'

import { chatQueryKeys } from '@/constants/queryKeys'

import { continueChatConversation } from '@/api/chat'

export const useContinueChatConversation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            id,
            locale
        }: { id: string, locale: ChatLocale }) => continueChatConversation(id, locale),
        onSuccess: () => queryClient.invalidateQueries({
            queryKey: chatQueryKeys.conversations
        })
    })
}
