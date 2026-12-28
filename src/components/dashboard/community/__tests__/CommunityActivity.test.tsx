import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    render,
    screen
} from '@testing-library/react'

import { CommunityActivity } from '../CommunityActivity'

const state = vi.hoisted(() => ({
    status: 'ready',
    posts: [] as object[],
    randomPosts: [] as object[],
    checkIns: [] as object[]
}))

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('@tanstack/react-query', () => ({
    useQuery: ({ queryKey }: { queryKey: string[] }) =>
        queryKey[1] === 'activityFallback'
            ? { data: state.randomPosts }
            : {
                data: { status: state.status, posts: state.posts },
                isLoading: false,
                isError: false
            }
}))

vi.mock('@/hooks/queries/useCheckIns', () => ({
    useCheckIns: () => ({ data: state.checkIns })
}))

vi.mock('@/hooks/ui/useDateLocale', () => ({
    useDateLocale: () => undefined
}))

const post = {
    id: 'p1',
    userId: 'u1',
    username: 'dana',
    firstName: 'Dana',
    lastName: 'Levi',
    actionKey: 'community.activity.posted',
    timestamp: '2026-01-01T00:00:00.000Z'
}

describe('CommunityActivity', () => {
    beforeEach(() => {
        state.status = 'ready'
        state.posts = []
        state.randomPosts = []
        state.checkIns = []
    })

    it('hides the card with no check-in and no posts', () => {
        state.status = 'processing'
        const { container } = render(<CommunityActivity/>)
        expect(container).toBeEmptyDOMElement()
    })

    it('shows posts to a user with no check-in without waiting', () => {
        state.status = 'processing'
        state.posts = [post]
        render(<CommunityActivity/>)
        expect(screen.getByText('Dana')).toBeInTheDocument()
    })

    it.each([
        ['with no check-in', 'processing', []],
        ['who has checked in', 'ready', [{ id: 'c1' }]]
    ])('shows random posts to a user %s and no recommendations', (
        _,
        status,
        checkIns
    ) => {
        state.status = status
        state.checkIns = checkIns
        state.randomPosts = [post]
        render(<CommunityActivity/>)
        expect(screen.getByText('Dana')).toBeInTheDocument()
    })

    it('hides the card from a user who has checked in when nothing was posted', () => {
        state.checkIns = [{ id: 'c1' }]
        const { container } = render(<CommunityActivity/>)
        expect(container).toBeEmptyDOMElement()
    })
})
