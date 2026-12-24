// @vitest-environment node
import { renderToString } from 'react-dom/server'
import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { useQuery } from '@tanstack/react-query'

import { useGetMe } from '@/hooks/queries/useGetMe'
import { useProfile } from '@/hooks/queries/useProfile'

import { QueryProvider } from '@/app/providers/QueryProvider'

vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: null, isLoading: false })
}))

vi.mock('@/api/auth', () => ({ getMe: vi.fn() }))
vi.mock('@/api/profile', () => ({ getProfile: vi.fn() }))

const DefaultQuery = () => {
    useQuery({
        queryKey: ['default'],
        queryFn: vi.fn(),
        enabled: false
    })

    return null
}

const MeQuery = () => {
    useGetMe(false)

    return null
}

const ProfileQuery = () => {
    useProfile()

    return null
}

// A garbage collection timer armed during a server render keeps the whole
// request and its response in memory until it fires, minutes later
describe('query client during a server render', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it.each([
        ['a query with the default options', DefaultQuery],
        ['useGetMe', MeQuery],
        ['useProfile', ProfileQuery]
    ])('leaves no timer behind for %s', (_name, Query) => {
        renderToString(
            <QueryProvider>
                <Query/>
            </QueryProvider>
        )

        expect(vi.getTimerCount()).toBe(0)
    })
})
