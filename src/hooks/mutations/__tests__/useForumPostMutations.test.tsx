import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { act } from '@testing-library/react'

import { useForumPostMutations } from '@/hooks/mutations/useForumPostMutations'

import { forumQueryKeys } from '@/constants/queryKeys'

import {
    invalidatedKeys,
    renderQueryHook
} from '@/__tests__/helpers/queryHarness'

const api = vi.hoisted(() => ({
    createReply: vi.fn(),
    updateReply: vi.fn(),
    deleteReply: vi.fn(),
    updatePost: vi.fn(),
    deletePost: vi.fn()
}))
const rememberAnonymity = vi.fn()

vi.mock('@/api/forum', () => api)
vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: { profile: { id: 'me' } } })
}))
vi.mock('@/hooks/profile/useRememberAnonymity', () => ({
    useRememberAnonymity: () => rememberAnonymity
}))

const render = () => renderQueryHook(
    () => useForumPostMutations({ postId: 'p1' })
)
const replyRelated = [
    forumQueryKeys.replies('p1'),
    forumQueryKeys.post('p1'),
    forumQueryKeys.posts
]

describe('reply mutations', () => {
    it('creates a reply as the signed-in user and refreshes thread and counts', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.reply.create.mutateAsync({
            body: 'Hi',
            isAnonymous: false
        } as never))

        expect(api.createReply).toHaveBeenCalledWith(
            'p1',
            expect.objectContaining({
                body: 'Hi',
                authorId: 'me',
                isAnonymous: false
            })
        )
        expect(rememberAnonymity).toHaveBeenCalledWith(false)
        expect(invalidatedKeys(invalidate)).toEqual(replyRelated)
    })

    it('updates a reply and refreshes only the thread', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.reply.update.mutateAsync({
            replyId: 'r1',
            data: { body: 'Edited' } as never
        }))

        expect(api.updateReply).toHaveBeenCalledWith(
            'p1',
            'r1',
            expect.objectContaining({ id: 'r1', body: 'Edited' })
        )
        expect(invalidatedKeys(invalidate)).toEqual([forumQueryKeys.replies('p1')])
    })

    it('deletes a reply and refreshes thread and counts', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.reply.delete.mutateAsync('r1'))

        expect(api.deleteReply).toHaveBeenCalledWith('p1', 'r1')
        expect(invalidatedKeys(invalidate)).toEqual(replyRelated)
    })
})

describe('post mutations', () => {
    it('updates the post, filling missing fields, and refreshes post, list and tags', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.post.update.mutateAsync({ body: 'New' } as never))

        expect(api.updatePost).toHaveBeenCalledWith('p1', {
            category: '',
            title: '',
            body: 'New',
            tags: []
        })
        expect(invalidatedKeys(invalidate)).toEqual([
            forumQueryKeys.post('p1'),
            forumQueryKeys.posts,
            forumQueryKeys.tags
        ])
    })

    it('deletes the post and refreshes the list', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.post.delete.mutateAsync())

        expect(api.deletePost).toHaveBeenCalledWith('p1')
        expect(invalidatedKeys(invalidate)).toEqual([forumQueryKeys.posts])
    })
})
