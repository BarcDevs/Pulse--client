import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'

import type { Post } from '@/types/community'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

const listed = vi.hoisted(() => ({ posts: [] as { id: string }[] }))

vi.mock('@/hooks/queries/useForumPosts', () => ({
    useForumPosts: () => ({
        data: { pages: [listed.posts] },
        isLoading: false,
        isFetchingNextPage: false,
        isError: false,
        error: null,
        hasNextPage: false,
        fetchNextPage: vi.fn()
    })
}))

vi.mock('@/hooks/ui/useInfiniteScrollSentinel', () => ({
    useInfiniteScrollSentinel: () => null
}))

vi.mock('@/components/community/posts/PostListFilterBar', () => ({
    PostListFilterBar: () => <div/>
}))

vi.mock('@/components/community/posts/postList/PostItem', () => ({
    PostItem: ({ post }: { post: { id: string } }) => (
        <div data-testid={'post'}>{post.id}</div>
    )
}))

import { PostList } from '@/components/community/posts/PostList'

const published = { id: 'post-1' } as Post

const renderedIds = () =>
    screen.getAllByTestId('post').map((item) => item.textContent)

describe('PostList prepended posts', () => {
    it('shows a prepended post the list does not have yet', () => {
        listed.posts = [{ id: 'post-0' }]

        render(<PostList prependPosts={[published]}/>)

        expect(renderedIds()).toEqual(['post-1', 'post-0'])
    })

    it('shows a published post once after the list returns it', () => {
        listed.posts = [{ id: 'post-1' }, { id: 'post-0' }]

        render(<PostList prependPosts={[published]}/>)

        expect(renderedIds()).toEqual(['post-1', 'post-0'])
    })
})
