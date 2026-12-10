import { useDeleteChatConversation } from '@/hooks/mutations/useDeleteChatConversation'
import { useRenameChatConversation } from '@/hooks/mutations/useRenameChatConversation'

type UseChatHistoryActionsProps = {
    conversationId: string | null
    onActiveDeletedAction: () => void
}

export const useChatHistoryActions = ({
    conversationId,
    onActiveDeletedAction
}: UseChatHistoryActionsProps) => {
    const deleteConversation = useDeleteChatConversation()
    const renameConversation = useRenameChatConversation()

    const deleteChat = async (id: string) => {
        await deleteConversation.mutateAsync(id)

        // The chat on screen was the one deleted: start a fresh one
        if (id === conversationId)
            onActiveDeletedAction()
    }

    const renameChat = async (id: string, title: string) => {
        await renameConversation.mutateAsync({
            id,
            title
        })
    }

    return {
        deleteChat,
        renameChat
    }
}
