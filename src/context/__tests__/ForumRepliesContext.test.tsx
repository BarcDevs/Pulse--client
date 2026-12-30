import type { ReactNode } from 'react'
import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    renderHook,
    waitFor
} from '@testing-library/react'

import {
    DRAFT_KEYS,
    getDraft,
    saveDraft
} from '@/utils/communityDraft'

import {
    ForumRepliesProvider,
    useForumRepliesContext
} from '@/context/ForumRepliesContext'

import { createDeferred } from '@/__tests__/helpers/deferred'

const mutations = vi.hoisted(() => ({
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn()
}))
const query = vi.hoisted(() => ({
    data: undefined as { pages: object[][] } | undefined,
    fetchNextPage: vi.fn()
}))
const toast = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }))
const showSessionExpired = vi.fn()
const showAuthExpiredWithDraft = vi.fn()

vi.mock('sonner', () => ({ toast }))
vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }))
vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({
        user: {
            id: 'u1',
            username: 'dana',
            firstName: 'Dana',
            lastName: 'Levi',
            profile: { id: 'me' }
        }
    })
}))
vi.mock('@/hooks/useAuthExpiredToast', () => ({
    useAuthExpiredToast: () => ({ showSessionExpired, showAuthExpiredWithDraft })
}))
vi.mock('@/hooks/queries/useForumReplies', () => ({
    useForumReplies: () => ({
        data: query.data,
        isLoading: false,
        isFetchingNextPage: false,
        isError: false,
        error: null,
        hasNextPage: true,
        fetchNextPage: query.fetchNextPage
    })
}))
vi.mock('@/hooks/mutations/useForumPostMutations', () => ({
    useForumPostMutations: () => ({
        reply: {
            create: { mutateAsync: mutations.create, isPending: false },
            update: { mutateAsync: mutations.update, isPending: false },
            delete: { mutateAsync: mutations.remove, isPending: false }
        }
    })
}))

const unauthorized = Object.assign(new Error('expired'), {
    response: { status: 401 }
})
const first = { id: 'r1', body: 'first' }
const second = { id: 'r2', body: 'second' }

const wrapper = ({ children }: { children: ReactNode }) => (
    <ForumRepliesProvider postId={'p1'}>
        {children}
    </ForumRepliesProvider>
)
const render = () => renderHook(useForumRepliesContext, { wrapper })
const bodies = (result: ReturnType<typeof render>['result']) =>
    result.current.replies.map((reply) => reply.body)
const form = { body: 'mine', isAnonymous: false } as never

beforeEach(() => {
    localStorage.clear()
    query.data = { pages: [[first], [first, second]] }
})

describe('ForumRepliesProvider reading', () => {
    it('lists each reply once across pages', () => {
        const { result } = render()

        expect(bodies(result)).toEqual(['first', 'second'])
        expect(result.current.hasMore).toBe(true)
    })

    it('asks for the next page', () => {
        const { result } = render()

        act(() => result.current.loadMore())

        expect(query.fetchNextPage).toHaveBeenCalled()
    })

    it('fails without its provider', () => {
        vi.spyOn(console, 'error').mockImplementation(() => {})

        expect(() => renderHook(useForumRepliesContext))
            .toThrow('useForumRepliesContext must be used within')
    })
})

describe('adding a reply', () => {
    it('shows it at once under the user name, then as saved', async () => {
        const server = createDeferred<object>()
        mutations.create.mockReturnValue(server.promise)
        saveDraft(DRAFT_KEYS.newReply('u1', 'p1'), 'newReply', form)
        const { result } = render()

        act(() => void result.current.addReply(form))

        expect(result.current.replies[0].body).toBe('mine')
        expect(result.current.replies[0].author?.user.username).toBe('dana')

        await act(async () => server.resolve({ id: 'r9', body: 'mine' }))

        expect(result.current.replies[0].id).toBe('r9')
        expect(toast.success).toHaveBeenCalled()
        expect(getDraft(DRAFT_KEYS.newReply('u1', 'p1'))).toBeNull()
    })

    it('removes it when saving fails and offers a retry', async () => {
        mutations.create.mockRejectedValue(new Error('boom'))
        const { result } = render()

        await act(() => result.current.addReply(form))

        expect(bodies(result)).toEqual(['first', 'second'])
        const retry = toast.error.mock.calls[0][1].action.onClick
        mutations.create.mockResolvedValue({ id: 'r9', body: 'mine' })
        await act(async () => retry())
        await waitFor(() => expect(bodies(result)).toContain('mine'))
    })

    it('keeps the text as a draft when the session expired', async () => {
        mutations.create.mockRejectedValue(unauthorized)
        const { result } = render()

        await act(() => result.current.addReply(form))

        expect(bodies(result)).toEqual(['first', 'second'])
        expect(getDraft(DRAFT_KEYS.newReply('u1', 'p1'))?.data).toEqual(form)
        expect(showAuthExpiredWithDraft).toHaveBeenCalled()
    })
})

describe('editing a reply', () => {
    it('shows the new text at once', async () => {
        mutations.update.mockResolvedValue({})
        const { result } = render()

        await act(() => result.current.updateReply('r1', form))

        expect(mutations.update).toHaveBeenCalledWith({ replyId: 'r1', data: form })
        expect(bodies(result)).toEqual(['mine', 'second'])
    })

    it('shows a later server change after the edit was saved', async () => {
        mutations.update.mockResolvedValue({})
        const { result, rerender } = render()
        await act(() => result.current.updateReply('r1', form))

        query.data = { pages: [[{ ...first, body: 'moderated' }, second]] }
        rerender()

        expect(bodies(result)).toEqual(['moderated', 'second'])
    })

    it('restores the old text when saving fails', async () => {
        mutations.update.mockRejectedValue(new Error('boom'))
        const { result } = render()

        await act(() => result.current.updateReply('r1', form))

        expect(bodies(result)).toEqual(['first', 'second'])
    })

    it('restores the old text and saves a draft when the session expired', async () => {
        mutations.update.mockRejectedValue(unauthorized)
        const { result } = render()

        await act(() => result.current.updateReply('r1', form))

        expect(bodies(result)).toEqual(['first', 'second'])
        expect(getDraft(DRAFT_KEYS.updateReply('u1', 'p1', 'r1'))?.data).toEqual(form)
    })
})

describe('deleting a reply', () => {
    it('hides it at once', async () => {
        mutations.remove.mockResolvedValue({})
        const { result } = render()

        await act(() => result.current.deleteReply('r1'))

        expect(bodies(result)).toEqual(['second'])
    })

    it('brings it back when deleting fails', async () => {
        mutations.remove.mockRejectedValue(new Error('boom'))
        const { result } = render()

        await act(() => result.current.deleteReply('r1'))

        expect(bodies(result)).toEqual(['first', 'second'])
    })

    it('brings it back and reports an expired session', async () => {
        mutations.remove.mockRejectedValue(unauthorized)
        const { result } = render()

        await act(() => result.current.deleteReply('r1'))

        expect(bodies(result)).toEqual(['first', 'second'])
        expect(showSessionExpired).toHaveBeenCalled()
    })
})
