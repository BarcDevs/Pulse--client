import type { Locale } from 'date-fns'

import type {
    CommunityActivityItem,
    Post,
    Reply
} from '@/types/community'
import { TranslatorFn } from '@/types/i18n'
import type { PartialUser } from '@/types/user'

import { toRelative } from '@/lib/time'
import { getUserFallback } from '@/lib/utils'

import { communityLocales } from '@/locales/communityLocales'

type ActivityDisplayItem = {
    id: string
    avatar: string
    user: string
    action: string
    time: string
}

// Stand-in author for a just-submitted anonymous item, until the server's
// alias author replaces it. Never carries the real user's name or picture
export const ANONYMOUS_AUTHOR: PartialUser = {
    id: '',
    image: null,
    user: {
        id: '',
        username: 'anonymous',
        firstName: '',
        lastName: ''
    }
}

// The server and the optimistic stand-in both name an anonymous author this way
export const isAnonymousAuthor = (
    author: PartialUser | undefined
): boolean => !author?.id && author?.user.username === 'anonymous'

export const getAuthorDisplayName = (
    author: PartialUser | undefined,
    fallback = 'Unknown'
): string => {
    if (!author) return fallback
    const { firstName, lastName, username } = author.user
    return firstName && lastName
        ? `${firstName} ${lastName}`
        : username
}

type ReplyAuthorView = {
    name: string
    initials: string | undefined
    imageSrc: string | undefined
    isDeleted: boolean
}

/** How to show a reply's author. A reply whose author's account was purged has
 * no author id: show the localized label and no initials (the card draws the
 * generic avatar), never the server's placeholder username */
export const getReplyAuthorView = (
    reply: Pick<Reply, 'authorId' | 'author'>,
    deletedLabel: string,
    anonymousLabel: string
): ReplyAuthorView => {
    if (reply.authorId === null) {
        return {
            name: deletedLabel,
            initials: undefined,
            imageSrc: undefined,
            isDeleted: true
        }
    }

    const authorUser = reply.author?.user

    return {
        name: isAnonymousAuthor(reply.author)
            ? anonymousLabel
            : getAuthorDisplayName(reply.author),
        initials: authorUser && getUserFallback(
            authorUser.firstName,
            authorUser.lastName
        ),
        imageSrc: reply.author?.image ?? undefined,
        isDeleted: false
    }
}

// Same wording the server picks for a recommended post
const getPostAction = (
    post: Post
): Pick<CommunityActivityItem, 'actionKey' | 'actionParams'> => {
    if (post.title.endsWith('?'))
        return { actionKey: 'recommendations.action.askedQuestion' }

    if (post.category === 'sharedProgress')
        return { actionKey: 'recommendations.action.sharedProgress' }

    if (post.category)
        return {
            actionKey: 'recommendations.action.postedAbout',
            actionParams: { category: post.category }
        }

    return { actionKey: 'recommendations.action.sharedPost' }
}

export const mapPostsToActivity = (posts: Post[]): CommunityActivityItem[] =>
    posts.map((post) => ({
        id: post.id,
        userId: post.author?.user.id ?? '',
        username: post.author?.user.username ?? '',
        firstName: post.author?.user.firstName ?? '',
        lastName: post.author?.user.lastName ?? '',
        ...getPostAction(post),
        timestamp: new Date(post.createdAt).toISOString()
    }))

export const mapActivityItems = (
    items: CommunityActivityItem[],
    t: TranslatorFn,
    dateLocale: Locale,
    limit: number
): ActivityDisplayItem[] =>
    items.slice(0, limit).map((item) => {
        const hasName = item.firstName || item.lastName
        const avatar = hasName
            ? getUserFallback(item.firstName, item.lastName)
            : item.username[0]?.toUpperCase() || '?'

        const params = item.actionParams?.category
            ? {
                ...item.actionParams,
                category: t(
                    `community.categories.names.${item.actionParams.category}`
                )
            }
            : item.actionParams

        return {
            id: item.id,
            avatar,
            user: !item.userId && item.username === 'anonymous'
                ? t(communityLocales.posts.anonymousUser)
                : item.firstName || item.username,
            action: t(item.actionKey, params),
            time: toRelative(new Date(item.timestamp), dateLocale)
        }
    })
