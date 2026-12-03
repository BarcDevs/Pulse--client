import { useTranslations } from 'next-intl'

import { useQueryClient } from '@tanstack/react-query'

import { Post } from '@/types/community'

import { useForumPostMutations } from '@/hooks/mutations/useForumPostMutations'
import { useAuthExpiredToast } from '@/hooks/useAuthExpiredToast'

import {
    clearDraft,
    DRAFT_KEYS,
    saveDraft
} from '@/utils/communityDraft'
import { withOptimisticToast } from '@/utils/optimisticToast'

import { forumQueryKeys } from '@/constants/queryKeys'

import { useAuth } from '@/context/AuthContext'

import { communityLocales } from '@/locales/communityLocales'
import { globalLocales } from '@/locales/globalLocales'
import { PostFormSchema } from '@/validations/forms/postFormSchema'

type UseUpdatePostHandlerParams = {
    postId: string
    setIsEditingPost: (isEditing: boolean) => void
}

export const useUpdatePostHandler = ({
    postId,
    setIsEditingPost
}: UseUpdatePostHandlerParams) => {
    const t = useTranslations()
    const queryClient = useQueryClient()
    const forumMutations = useForumPostMutations({ postId })
    const { showAuthExpiredWithDraft } = useAuthExpiredToast()
    const { user } = useAuth()

    const handleUpdatePost = (data: PostFormSchema): Promise<void> => {
        const snapshot = queryClient.getQueryData<Post>(
            forumQueryKeys.post(postId)
        )
        queryClient.setQueryData(
            forumQueryKeys.post(postId),
            (old: Post | undefined) => {
                if (!old) return old
                return {
                    ...old,
                    title: data.title ?? old.title,
                    body: data.body,
                    category: data.category ?? old.category,
                    tags: (data.tags ?? []).map(
                        (slug) => ({ id: slug, slug })
                    ),
                    updatedAt: new Date()
                }
            }
        )
        setIsEditingPost(false)

        const successMsg = t(
            communityLocales.toasts.postUpdated
        )
        const errorMsg = t(
            communityLocales.toasts.postUpdateFailed
        )
        const retryLabel = t(
            globalLocales.shared.retry
        )

        return withOptimisticToast({
            action: forumMutations.post.update.mutateAsync(data),
            successMsg,
            errorMsg,
            retryLabel,
            onRetry: () => void handleUpdatePost(data),
            onSuccess: () => clearDraft(DRAFT_KEYS.updatePost(user?.id, postId)),
            onError: () => {
                queryClient.setQueryData(
                    forumQueryKeys.post(postId),
                    snapshot
                )
            },
            onUnauthorized: () => {
                queryClient.setQueryData(
                    forumQueryKeys.post(postId),
                    snapshot
                )
                saveDraft(
                    DRAFT_KEYS.updatePost(user?.id, postId),
                    'updatePost',
                    data,
                    postId
                )
                showAuthExpiredWithDraft()
            }
        })
    }

    return {
        handleUpdatePost,
        isUpdating: forumMutations.post.update.isPending
    }
}
