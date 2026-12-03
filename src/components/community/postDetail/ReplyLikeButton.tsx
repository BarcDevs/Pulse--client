import { useTranslations } from 'next-intl'

import { Heart } from 'lucide-react'

import type { Reply } from '@/types/community'

import { PostActionButton } from '@/components/community/posts/postList/PostActionButton'

import { useReplyInteractions } from '@/hooks/mutations/useReplyInteractions'

import { communityLocales } from '@/locales/communityLocales'

type ReplyLikeButtonProps = {
    postId: string
    reply: Reply
}

export const ReplyLikeButton = ({
    postId,
    reply
}: ReplyLikeButtonProps) => {
    const t = useTranslations()
    const {
        liked,
        likeCount,
        toggleLike
    } = useReplyInteractions({
        postId,
        replyId: reply.id,
        initialLikes: reply._count?.likes ?? 0
    })

    return (
        <div className={'flex items-center gap-1 mt-2'}>
            <PostActionButton
                icon={Heart}
                ariaLabel={t(communityLocales.postActions.solidarity)}
                count={likeCount}
                isActive={liked}
                activeClassName={'text-destructive hover:text-destructive'}
                onClick={toggleLike}
            />
        </div>
    )
}
