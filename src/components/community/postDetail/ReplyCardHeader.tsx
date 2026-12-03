import { useTranslations } from 'next-intl'

import { ActionsMenu } from '@/components/shared/ActionsMenu'
import { Badge } from '@/components/shared/badges/Badge'

import { communityLocales } from '@/locales/communityLocales'

type ReplyCardHeaderProps = {
    authorName: string
    isPostAuthor: boolean
    timeAgo: string
    isEdited: boolean
    isOwner: boolean
    isEditing: boolean
    isDeleting: boolean
    onEditAction: () => void
    onDeleteAction: () => Promise<void>
}

export const ReplyCardHeader = ({
    authorName,
    isPostAuthor,
    timeAgo,
    isEdited,
    isOwner,
    isEditing,
    isDeleting,
    onEditAction,
    onDeleteAction
}: ReplyCardHeaderProps) => {
    const t = useTranslations()

    const editReplyLabel = t(
        communityLocales.postActions.editReply
    )
    const deleteReplyLabel = t(
        communityLocales.postActions.deleteReply
    )
    const cancelLabel = t(
        communityLocales.postForm.cancel
    )
    const deleteReplyTitle = t(
        communityLocales.confirmations.deleteReplyTitle
    )
    const deleteReplyDesc = t(
        communityLocales.confirmations.deleteReplyDescription
    )

    return (
        <div className={'flex items-center justify-between gap-2 mb-1'}>
            <div className={'flex items-center gap-2 min-w-0'}>
                <span className={'font-semibold text-sm truncate'}>
                    {authorName}
                </span>
                {isPostAuthor && (
                    <Badge>
                        {t(communityLocales.postDetail.authorBadge)}
                    </Badge>
                )}
                <span className={'text-xs text-muted-foreground whitespace-nowrap'}>
                    {timeAgo}
                    {isEdited && (
                        <span className={'italic ms-1'}>
                            {t(communityLocales.posts.edited)}
                        </span>
                    )}
                </span>
            </div>

            {isOwner && !isEditing && (
                <ActionsMenu
                    onEditAction={onEditAction}
                    onDeleteAction={onDeleteAction}
                    isLoading={isDeleting}
                    editLabel={editReplyLabel}
                    deleteLabel={deleteReplyLabel}
                    cancelLabel={cancelLabel}
                    confirmTitle={deleteReplyTitle}
                    confirmDescription={deleteReplyDesc}
                />
            )}
        </div>
    )
}
