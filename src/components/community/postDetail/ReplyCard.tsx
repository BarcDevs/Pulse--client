'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import type { Reply } from '@/types/community'

import { ReplyCardHeader } from '@/components/community/postDetail/ReplyCardHeader'
import { ReplyLikeButton } from '@/components/community/postDetail/ReplyLikeButton'
import { PostForm } from '@/components/community/postForm/PostForm'
import { DeletedUserAvatar } from '@/components/shared/avatars/DeletedUserAvatar'
import { UserAvatar } from '@/components/shared/avatars/UserAvatar'

import { useDateLocale } from '@/hooks/ui/useDateLocale'

import { toRelative } from '@/lib/time'
import { cn } from '@/lib/utils'

import { getReplyAuthorView } from '@/utils/community'
import {
    DRAFT_KEYS,
    getDraft
} from '@/utils/communityDraft'
import { sanitizeHtml } from '@/utils/sanitizeHtml'

import { useAuth } from '@/context/AuthContext'

import { communityLocales } from '@/locales/communityLocales'
import { PostFormSchema } from '@/validations/forms/postFormSchema'

type ReplyCardProps = {
    reply: Reply
    postId: string
    currentUserId?: string
    postAuthorId?: string
    isNested?: boolean
    onDeleteAction: () => Promise<void>
    onUpdateAction: (
        replyId: string,
        data: PostFormSchema
    ) => Promise<void>
    isDeleting?: boolean
}

export const ReplyCard = ({
    reply,
    postId,
    currentUserId,
    postAuthorId,
    isNested = false,
    onDeleteAction,
    onUpdateAction,
    isDeleting = false
}: ReplyCardProps) => {
    const t = useTranslations()
    const { user } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
    const {
        name: authorName,
        initials,
        imageSrc,
        isDeleted
    } = getReplyAuthorView(
        reply,
        t(communityLocales.postDetail.deletedUser),
        t(communityLocales.posts.anonymousUser)
    )
    const isOwner = !isDeleted && currentUserId === reply.authorId
    const isPostAuthor = !isDeleted && !!postAuthorId
        && reply.authorId === postAuthorId
    const dateLocale = useDateLocale()
    const timeAgo = toRelative(
        new Date(reply.createdAt),
        dateLocale
    )
    const sanitizedBody = sanitizeHtml(reply.body)
    const isEdited = reply.updatedAt !== null
    const [editDraft] = useState(() =>
        getDraft(DRAFT_KEYS.updateReply(
            user?.id,
            postId,
            reply.id
        ))?.data
    )

    const handleUpdate = (
        data: PostFormSchema
    ): Promise<void> => {
        setIsEditing(false)
        return onUpdateAction(reply.id, data)
    }

    return (
        <div className={cn(
            'flex gap-3 p-4 rounded-lg border border-border bg-secondary-50',
            isNested
                ? 'ms-6 border-s-2 border-s-muted'
                : 'border-s-4 border-s-primary'
        )}>
            {isDeleted && <DeletedUserAvatar/>}
            {initials && (
                <UserAvatar
                    initials={initials}
                    imageSrc={imageSrc}
                />
            )}

            <div className={'flex-1 min-w-0'}>
                <ReplyCardHeader
                    authorName={authorName}
                    isPostAuthor={isPostAuthor}
                    timeAgo={timeAgo}
                    isEdited={isEdited}
                    isOwner={isOwner}
                    isEditing={isEditing}
                    isDeleting={isDeleting}
                    onEditAction={() => setIsEditing(true)}
                    onDeleteAction={onDeleteAction}
                />

                {isEditing ? (
                    <PostForm
                        isReply={true}
                        isOpen={true}
                        isLoading={isDeleting}
                        onSubmitAction={handleUpdate}
                        onCancelAction={() => setIsEditing(false)}
                        defaultValues={
                            editDraft
                            ?? { body: reply.body }
                        }
                        submitLabel={t(communityLocales.postForm.saveChanges)}
                        hideHeader={true}
                    />
                ) : (
                    <div
                        className={'prose prose-sm max-w-none text-sm'}
                        dangerouslySetInnerHTML={{
                            __html: sanitizedBody
                        }}
                    />
                )}

                {!isEditing && (
                    <ReplyLikeButton
                        postId={postId}
                        reply={reply}
                    />
                )}
            </div>
        </div>
    )
}
