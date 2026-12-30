import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    waitFor
} from '@testing-library/react'

import { usePostInteractions } from '@/hooks/mutations/usePostInteractions'
import { useReplyInteractions } from '@/hooks/mutations/useReplyInteractions'

import { authQueryKeys } from '@/constants/queryKeys'
import { ROUTES } from '@/constants/routes'

import { renderQueryHook } from '@/__tests__/helpers/queryHarness'

const api = vi.hoisted(() => ({
    likePost: vi.fn(),
    savePost: vi.fn(),
    likeReply: vi.fn()
}))
const state = vi.hoisted(() => ({
    user: null as object | null,
    profile: null as object | null
}))
const toastInfo = vi.fn()
const showSessionExpired = vi.fn()
const push = vi.fn()

vi.mock('@/api/forum', () => api)
vi.mock('next/navigation', () => ({
    useRouter: () => ({ push }),
    usePathname: () => '/community/p1'
}))
vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }))
vi.mock('sonner', () => ({
    toast: { info: (...args: unknown[]) => toastInfo(...args) }
}))
vi.mock('@/context/AuthContext', () => ({ useAuth: () => ({ user: state.user }) }))
vi.mock('@/hooks/queries/useProfile', () => ({
    useProfile: () => ({ profile: state.profile })
}))
vi.mock('@/hooks/useAuthExpiredToast', () => ({
    useAuthExpiredToast: () => ({ showSessionExpired })
}))

const profile = {
    likedPostIds: [] as string[],
    savedPostIds: [] as string[],
    likedReplyIds: [] as string[]
}
const unauthorized = Object.assign(new Error('expired'), {
    response: { status: 401 }
})
const loginRedirect = ROUTES.loginWithRedirect('/community/p1')

const renderPost = () => {
    const rendered = renderQueryHook(
        () => usePostInteractions({ postId: 'p1', initialLikes: 4 })
    )
    rendered.client.setQueryData(authQueryKeys.profile, profile)
    return rendered
}
const renderReply = () => {
    const rendered = renderQueryHook(
        () => useReplyInteractions({
            postId: 'p1',
            replyId: 'r1',
            initialLikes: 2
        })
    )
    rendered.client.setQueryData(authQueryKeys.profile, profile)
    return rendered
}
const cached = (client: ReturnType<typeof renderPost>['client']) =>
    client.getQueryData<typeof profile>(authQueryKeys.profile)!

const askedToLogIn = (message: string) => {
    expect(toastInfo).toHaveBeenCalledWith(message, expect.anything())
    toastInfo.mock.calls[0][1].action.onClick()
    expect(push).toHaveBeenCalledWith(loginRedirect)
}

beforeEach(() => {
    state.user = { id: 'me' }
    state.profile = profile
})

describe('usePostInteractions', () => {
    it('counts a like at once and settles on the server count', async () => {
        let resolve: (value: object) => void = () => {}
        api.likePost.mockReturnValue(new Promise((done) => { resolve = done }))
        const { result, client } = renderPost()

        act(() => result.current.like.toggle())

        expect(result.current.like.count).toBe(5)
        await waitFor(() => expect(cached(client).likedPostIds).toEqual(['p1']))

        await act(async () => resolve({ liked: true, likes: 9 }))

        await waitFor(() => expect(result.current.like.count).toBe(9))
    })

    it('counts down when removing a like', () => {
        state.profile = { ...profile, likedPostIds: ['p1'] }
        api.likePost.mockReturnValue(new Promise(() => {}))
        const { result } = renderPost()

        act(() => result.current.like.toggle())

        expect(result.current.like.isActive).toBe(true)
        expect(result.current.like.count).toBe(3)
    })

    it('rolls count and profile back when the like fails', async () => {
        api.likePost.mockRejectedValue(new Error('boom'))
        const { result, client } = renderPost()

        act(() => result.current.like.toggle())

        await waitFor(() => expect(result.current.like.count).toBe(4))
        expect(cached(client).likedPostIds).toEqual([])
        expect(showSessionExpired).not.toHaveBeenCalled()
    })

    it('says the session expired when the like is rejected with 401', async () => {
        api.likePost.mockRejectedValue(unauthorized)
        const { result } = renderPost()

        act(() => result.current.like.toggle())

        await waitFor(() => expect(showSessionExpired).toHaveBeenCalled())
    })

    it('sends one like while the previous one is pending', async () => {
        api.likePost.mockReturnValue(new Promise(() => {}))
        const { result } = renderPost()

        act(() => result.current.like.toggle())
        await waitFor(() => expect(result.current.like.isPending).toBe(true))
        act(() => result.current.like.toggle())

        expect(api.likePost).toHaveBeenCalledTimes(1)
        expect(result.current.like.count).toBe(5)
    })

    it('saves a post in the profile', async () => {
        api.savePost.mockResolvedValue({ saved: true })
        const { result, client } = renderPost()

        act(() => result.current.save.toggle())

        await waitFor(() => expect(cached(client).savedPostIds).toEqual(['p1']))
    })

    it('rolls a failed save back and reports an expired session', async () => {
        api.savePost.mockRejectedValue(unauthorized)
        const { result, client } = renderPost()

        act(() => result.current.save.toggle())

        await waitFor(() => expect(showSessionExpired).toHaveBeenCalled())
        expect(cached(client).savedPostIds).toEqual([])
    })

    it('asks a signed-out visitor to log in before liking', () => {
        state.user = null
        const { result } = renderPost()

        act(() => result.current.like.toggle())

        expect(api.likePost).not.toHaveBeenCalled()
        expect(result.current.like.count).toBe(4)
        askedToLogIn('community.toasts.loginToLike')
    })

    it('asks a signed-out visitor to log in before saving', () => {
        state.user = null
        const { result } = renderPost()

        act(() => result.current.save.toggle())

        expect(api.savePost).not.toHaveBeenCalled()
        askedToLogIn('community.toasts.loginToSave')
    })
})

describe('useReplyInteractions', () => {
    it('counts a like at once and settles on the server count', async () => {
        api.likeReply.mockResolvedValue({ liked: true, likes: 7 })
        const { result, client } = renderReply()

        act(() => result.current.toggleLike())

        await waitFor(() => expect(result.current.likeCount).toBe(7))
        expect(api.likeReply).toHaveBeenCalledWith('p1', 'r1')
        expect(cached(client).likedReplyIds).toEqual(['r1'])
    })

    it('rolls back and reports an expired session', async () => {
        api.likeReply.mockRejectedValue(unauthorized)
        const { result } = renderReply()

        act(() => result.current.toggleLike())

        await waitFor(() => expect(showSessionExpired).toHaveBeenCalled())
        expect(result.current.likeCount).toBe(2)
    })

    it('asks a signed-out visitor to log in', () => {
        state.user = null
        const { result } = renderReply()

        act(() => result.current.toggleLike())

        expect(api.likeReply).not.toHaveBeenCalled()
        askedToLogIn('community.toasts.loginToLikeReply')
    })
})
