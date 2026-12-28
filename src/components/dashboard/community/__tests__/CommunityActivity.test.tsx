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
    checkIns: [] as object[]
}))

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('@tanstack/react-query', () => ({
    useQuery: () => ({
        data: { status: state.status, posts: state.posts },
        isLoading: false,
        isError: false
    })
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

    it('says there are no posts to a user who has checked in', () => {
        state.checkIns = [{ id: 'c1' }]
        render(<CommunityActivity/>)
        expect(screen.getByText('community.activity.empty')).toBeInTheDocument()
    })
})
