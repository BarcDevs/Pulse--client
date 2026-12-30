'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

import { isAxiosError } from 'axios'
import { ArrowLeft } from 'lucide-react'

import { PostDetailActions } from '@/components/community/postDetail/PostDetailActions'
import { PostDetailCard } from '@/components/community/postDetail/PostDetailCard'
import { PostDetailSkeletons } from '@/components/community/postDetail/PostDetailSkeletons'
import { PostNotFound } from '@/components/community/postDetail/PostNotFound'
import { RepliesSection } from '@/components/community/postDetail/RepliesSection'
import { PostForm } from '@/components/community/postForm/PostForm'
import { ErrorDisplay } from '@/components/shared/ErrorDisplay'

import { useForumPost } from '@/hooks/queries/useForumPost'
import { useRecordPostView } from '@/hooks/queries/useRecordPostView'
import { useDateLocale } from '@/hooks/ui/useDateLocale'
import { useUpdatePostHandler } from '@/hooks/useUpdatePostHandler'

import { toRelative } from '@/lib/time'

import {
    getAuthorDisplayName,
    isAnonymousAuthor
} from '@/utils/community'
import {
    DRAFT_KEYS,
    getDraft
} from '@/utils/communityDraft'
import { sanitizeHtml } from '@/utils/sanitizeHtml'

import { ROUTES } from '@/constants/routes'

import { useAuth } from '@/context/AuthContext'
import { usePostDetail } from '@/context/PostDetailContext'

import { communityLocales } from '@/locales/communityLocales'

export const PostDetailContent = () => {
    const {
        postId,
        isEditingPost,
        setIsEditingPost
    } = usePostDetail()
    const router = useRouter()
    const t = useTranslations()
    const dateLocale = useDateLocale()
    const { user } = useAuth()
    const {
        handleUpdatePost,
        isUpdating
    } = useUpdatePostHandler({
        postId,
        setIsEditingPost
    })

    const {
        data: post,
        isLoading: isPostLoading,
        isError: isPostError,
        error: postError
    } = useForumPost(postId)

    useRecordPostView(postId)

    if (isPostLoading) return <PostDetailSkeletons/>

    if (isPostError) {
        const isNotFound =
            isAxiosError(postError)
            && postError.response?.status === 404

        if (isNotFound) return <PostNotFound/>
        return <ErrorDisplay error={postError}/>
    }

    const sanitizedBody = post ? sanitizeHtml(post.body) : ''

    const author = post
        ? isAnonymousAuthor(post.author)
            ? t(communityLocales.posts.anonymousUser)
            : getAuthorDisplayName(post.author, 'Unknown')
        : ''

    const timeAgo = post
        ? toRelative(new Date(post.createdAt), dateLocale) : ''

    const handleTagSelect = (
        tag: string | null
    ) => {
        const url = tag
            ? `${ROUTES.COMMUNITY}?tag=${encodeURIComponent(tag)}`
            : ROUTES.COMMUNITY
        router.push(url)
    }

    const tagDefaultValues = post && Array.isArray(post.tags)
        ? post.tags.map((tag) => tag.slug)
        : []

    const editDraft = getDraft(DRAFT_KEYS.updatePost(user?.id, postId))

    return (
        <div className={'space-y-6'}>
            <Link
                href={ROUTES.COMMUNITY}
                className={'inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors'}
            >
                <ArrowLeft className={'h-4 w-4 rtl:-scale-x-100'}/>
                {t(communityLocales.postDetail.backToCommunity)}
            </Link>

            <div className={'relative rounded-2xl bg-surface-card shadow-sm overflow-hidden'}>
                {isEditingPost && post ? (
                    <PostForm
                        isReply={false}
                        isOpen={true}
                        isLoading={isUpdating}
                        onSubmitAction={handleUpdatePost}
                        onCancelAction={() => setIsEditingPost(false)}
                        defaultValues={editDraft?.data ?? {
                            title: post.title,
                            category: post.category,
                            body: post.body,
                            tags: tagDefaultValues
                        }}
                        submitLabel={t(communityLocales.postForm.saveChanges)}
                        hideHeader={true}
                    />
                ) : (
                    <>
                        <PostDetailCard
                            post={post}
                            sanitizedBody={sanitizedBody}
                            author={author}
                            timeAgo={timeAgo}
                            onTagSelectAction={handleTagSelect}
                        />
                        <PostDetailActions
                            postId={postId}
                            post={post}
                        />
                    </>
                )}
            </div>

            <RepliesSection
                postId={postId}
                postAuthorId={post?.authorId}
                totalReplies={post?._count?.replies}
            />
        </div>
    )
}
