'use client'

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useRef,
    useState
} from 'react'

import { useTranslations } from 'next-intl'

import type { Reply } from '@/types/community'
import { ContextProps } from '@/types/react'

import { useForumPostMutations } from '@/hooks/mutations/useForumPostMutations'
import { useForumReplies } from '@/hooks/queries/useForumReplies'
import { useAuthExpiredToast } from '@/hooks/useAuthExpiredToast'

import { ANONYMOUS_AUTHOR } from '@/utils/community'
import {
    clearDraft,
    DRAFT_KEYS,
    saveDraft
} from '@/utils/communityDraft'
import { withOptimisticToast } from '@/utils/optimisticToast'

import { useAuth } from '@/context/AuthContext'

import { communityLocales } from '@/locales/communityLocales'
import { globalLocales } from '@/locales/globalLocales'
import { PostFormSchema } from '@/validations/forms/postFormSchema'

type ForumRepliesContextType = {
    replies: Reply[]
    isLoading: boolean
    isFetching: boolean
    isError: boolean
    error: Error | null
    isPending: boolean
    hasMore: boolean
    loadMore: () => void
    addReply: (data: PostFormSchema) => Promise<void>
    updateReply: (
        replyId: string,
        data: PostFormSchema
    ) => Promise<void>
    deleteReply: (replyId: string) => Promise<void>
}

const ForumRepliesContext =
    createContext<ForumRepliesContextType | null>(null)

/** A local edit, applied only while the server still returns the text it replaced */
type PendingEdit = {
    body: string
    replacedBody?: string
}

type ForumRepliesStateProviderProps = {
    postId: string
    initialReplies: Reply[]
    isLoading: boolean
    isFetching: boolean
    isError: boolean
    error?: Error
    hasMore: boolean
    loadMore: () => void
} & ContextProps

const ForumRepliesStateProvider = ({
    children,
    postId,
    initialReplies,
    isLoading,
    isFetching,
    isError,
    error,
    hasMore,
    loadMore
}: ForumRepliesStateProviderProps) => {
    const t = useTranslations()
    const { user } = useAuth()
    const {
        showSessionExpired,
        showAuthExpiredWithDraft
    } = useAuthExpiredToast()
    const forumMutations = useForumPostMutations({ postId })
    const tempIdRef = useRef(0)

    /** Optimistic delta — separate from server state so initialReplies updates
     * (new pages) never wipe in-flight mutations */
    const [pendingAdds, setPendingAdds] = useState<Reply[]>([])
    const [pendingBodies, setPendingBodies] = useState<Record<string, PendingEdit>>({})
    const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set())

    /** Derive full list at render time — deduplication filter removes pending
     * adds whose real reply has arrived in initialReplies */
    const replies = useMemo(() => [
        ...pendingAdds.filter((pending) =>
            !initialReplies.some((server) => server.id === pending.id)),
        ...initialReplies
            .filter((reply) => !deletedIds.has(reply.id))
            .map((reply) => {
                const edit = pendingBodies[reply.id]
                return edit && edit.replacedBody === reply.body
                    ? { ...reply, body: edit.body }
                    : reply
            })
    ], [
        pendingAdds,
        initialReplies,
        deletedIds,
        pendingBodies
    ])

    const isPending =
        forumMutations.reply.create.isPending
        || forumMutations.reply.update.isPending
        || forumMutations.reply.delete.isPending

    const handleAddReply = (
        data: PostFormSchema
    ): Promise<void> => {
        tempIdRef.current += 1
        const tempId = `temp-reply-${postId}-${tempIdRef.current}`
        const tempReply: Reply = {
            id: tempId,
            body: data.body,
            createdAt: new Date(),
            updatedAt: null,
            authorId: user?.profile?.id ?? '',
            isAnonymous: data.isAnonymous,
            author: data.isAnonymous ? ANONYMOUS_AUTHOR : user ? {
                id: user.profile?.id ?? '',
                image: null,
                user: {
                    id: user.id,
                    username: user.username,
                    firstName: user.firstName,
                    lastName: user.lastName
                }
            } : undefined
        }
        setPendingAdds((prev) => [tempReply, ...prev])

        return withOptimisticToast({
            action: forumMutations.reply.create.mutateAsync(data).then((reply) => {
                setPendingAdds((prev) => prev.map((r) =>
                    r.id === tempId
                        ? { ...reply, author: tempReply.author }
                        : r
                ))
            }),
            successMsg: t(communityLocales.toasts.replyPosted),
            errorMsg: t(communityLocales.toasts.replyPostFailed),
            retryLabel: t(globalLocales.shared.retry),
            onRetry: () => void handleAddReply(data),
            onSuccess: () => clearDraft(DRAFT_KEYS.newReply(user?.id, postId)),
            onError: () => setPendingAdds((prev) =>
                prev.filter((r) => r.id !== tempId)
            ),
            onUnauthorized: () => {
                setPendingAdds((prev) =>
                    prev.filter((r) => r.id !== tempId)
                )
                saveDraft(
                    DRAFT_KEYS.newReply(user?.id, postId),
                    'newReply',
                    data,
                    postId
                )
                showAuthExpiredWithDraft()
            }
        })
    }

    const handleUpdateReply = (
        replyId: string,
        data: PostFormSchema
    ): Promise<void> => {
        const snapshot = pendingBodies[replyId]
        const replacedBody = initialReplies
            .find((reply) => reply.id === replyId)?.body
        setPendingBodies((prev) => ({
            ...prev,
            [replyId]: {
                body: data.body,
                replacedBody
            }
        }))

        return withOptimisticToast({
            action: forumMutations.reply.update.mutateAsync({ replyId, data }),
            successMsg: t(communityLocales.toasts.replyUpdated),
            errorMsg: t(communityLocales.toasts.replyUpdateFailed),
            retryLabel: t(globalLocales.shared.retry),
            onRetry: () => void handleUpdateReply(replyId, data),
            onSuccess: () => clearDraft(
                DRAFT_KEYS.updateReply(user?.id, postId, replyId)
            ),
            onError: () => setPendingBodies((prev) => {
                const next = { ...prev }
                if (snapshot !== undefined) next[replyId] = snapshot
                else delete next[replyId]
                return next
            }),
            onUnauthorized: () => {
                setPendingBodies((prev) => {
                    const next = { ...prev }
                    if (snapshot !== undefined) next[replyId] = snapshot
                    else delete next[replyId]
                    return next
                })
                saveDraft(
                    DRAFT_KEYS.updateReply(user?.id, postId, replyId),
                    'updateReply',
                    data,
                    postId,
                    replyId
                )
                showAuthExpiredWithDraft()
            }
        })
    }

    const handleDeleteReply = (
        replyId: string
    ): Promise<void> => {
        setDeletedIds((prev) => new Set([...prev, replyId]))

        return withOptimisticToast({
            action: forumMutations.reply.delete.mutateAsync(replyId),
            successMsg: t(communityLocales.toasts.replyDeleted),
            errorMsg: t(communityLocales.toasts.replyDeleteFailed),
            retryLabel: t(globalLocales.shared.retry),
            onRetry: () => void handleDeleteReply(replyId),
            onError: () => setDeletedIds((prev) => {
                const next = new Set(prev)
                next.delete(replyId)
                return next
            }),
            onUnauthorized: () => {
                setDeletedIds((prev) => {
                    const next = new Set(prev)
                    next.delete(replyId)
                    return next
                })
                showSessionExpired()
            }
        })
    }

    const value: ForumRepliesContextType = {
        replies,
        isLoading,
        isFetching,
        isError,
        error: error ?? null,
        isPending,
        hasMore,
        loadMore,
        addReply: handleAddReply,
        updateReply: handleUpdateReply,
        deleteReply: handleDeleteReply
    }

    return (
        <ForumRepliesContext.Provider value={value}>
            {children}
        </ForumRepliesContext.Provider>
    )
}

type ForumRepliesProviderProps = {
    postId: string
} & ContextProps

export const ForumRepliesProvider = ({
    children,
    postId
}: ForumRepliesProviderProps) => {
    const {
        data,
        isLoading,
        isFetchingNextPage,
        isError,
        error,
        hasNextPage,
        fetchNextPage
    } = useForumReplies(postId)

    const replies = useMemo(() => {
        const seen = new Set<string>()
        return (data?.pages.flat() ?? []).filter((r) => {
            if (seen.has(r.id)) return false
            seen.add(r.id)
            return true
        })
    }, [data])
    const hasMore = hasNextPage ?? false
    const loadMore = useCallback(
        () => void fetchNextPage(),
        [fetchNextPage]
    )

    return (
        <ForumRepliesStateProvider
            postId={postId}
            initialReplies={replies}
            isLoading={isLoading}
            isFetching={isFetchingNextPage}
            isError={isError}
            error={error ?? undefined}
            hasMore={hasMore}
            loadMore={loadMore}
        >
            {children}
        </ForumRepliesStateProvider>
    )
}

export const useForumRepliesContext = () => {
    const context = useContext(ForumRepliesContext)
    if (!context) {
        throw new Error(
            'useForumRepliesContext must be used within ForumRepliesProvider'
        )
    }
    return context
}
