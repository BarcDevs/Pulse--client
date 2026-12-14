'use client'

import {
    useMemo,
    useState
} from 'react'

import { useTranslations } from 'next-intl'

import type {
    FilterType,
    Post as PostType
} from '@/types/community'

import { EmptyState } from '@/components/shared/EmptyState'
import { ErrorDisplay } from '@/components/shared/ErrorDisplay'

import { useForumPosts } from '@/hooks/queries/useForumPosts'
import { useInfiniteScrollSentinel } from '@/hooks/ui/useInfiniteScrollSentinel'
import { useUnlistedPosts } from '@/hooks/useUnlistedPosts'

import { communityLocales } from '@/locales/communityLocales'

import { PostItem } from './postList/PostItem'
import { PostTagFilterBanner } from './postList/PostTagFilterBanner'
import { PostListFilterBar } from './PostListFilterBar'
import { PostListSkeletons } from './PostListSkeletons'

// todo - move to config
const PAGE_SIZE = 20

type PostListProps = {
    tag?: string | null
    search?: string
    onTagSelectAction?: (tag: string | null) => void
    prependPosts?: PostType[]
}

export const PostList = ({
    tag,
    search,
    onTagSelectAction,
    prependPosts
}: PostListProps) => {
    const t = useTranslations()
    const [activeFilter, setActiveFilter] =
        useState<FilterType>('newest')
    const [category, setCategory] =
        useState<string | null>(null)
    const query = useMemo(
        () => {
            const q: {
                limit: number
                filter: FilterType
                tag?: string
                category?: string
                search?: string
            } = {
                limit: PAGE_SIZE,
                filter: activeFilter
            }
            if (tag) q.tag = tag
            if (category) q.category = category
            if (search) q.search = search
            return q
        },
        [
            tag,
            category,
            activeFilter,
            search
        ]
    )

    const {
        data,
        isLoading,
        isFetchingNextPage,
        isError,
        error,
        hasNextPage,
        fetchNextPage
    } = useForumPosts(query)

    const sentinelRef = useInfiniteScrollSentinel({
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage
    })

    const allPosts = useMemo(
        () => data?.pages.flat() ?? [],
        [data]
    )

    const unlistedPosts = useUnlistedPosts(prependPosts, allPosts)

    const emptyMessage = (
        tag || category
    )
        ? t(communityLocales.posts.emptyWithFilter)
        : t(communityLocales.posts.empty)

    return (
        <div className={'rounded-2xl bg-surface-card overflow-hidden'}>
            <PostListFilterBar
                activeFilter={activeFilter}
                category={category}
                onFilterChangeAction={setActiveFilter}
                onCategoryChangeAction={setCategory}
            />

            {tag && (
                <PostTagFilterBanner
                    tag={tag}
                    onClear={() =>
                        onTagSelectAction?.(null)
                    }
                />
            )}

            <div className={'divide-y divide-border'}>
                {unlistedPosts?.map((post) => (
                    <PostItem
                        key={post.id}
                        post={post}
                        onTagSelectAction={onTagSelectAction}
                        activeTag={tag}
                    />
                ))}
                {isLoading
                && allPosts.length === 0 ? (
                    <PostListSkeletons/>
                ) : isError ? (
                    <div className={'p-6 flex--center'}>
                        <ErrorDisplay error={error}/>
                    </div>
                ) : allPosts.length === 0 ? (
                    <EmptyState message={emptyMessage}/>
                ) : (
                    <>
                        {allPosts.map(
                            (post) => (
                                <PostItem
                                    key={post.id}
                                    post={post}
                                    onTagSelectAction={
                                        onTagSelectAction
                                    }
                                    activeTag={tag}
                                />
                            )
                        )}
                        {hasNextPage && (
                            <div ref={sentinelRef}>
                                {isFetchingNextPage && (
                                    <PostListSkeletons count={2}/>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}
