import type { ReactNode } from 'react'
import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query'
import {
    act,
    renderHook,
    waitFor
} from '@testing-library/react'

import { useWhatsNew } from '@/hooks/queries/useWhatsNew'

const fetchUnseenChangelog = vi.fn()
const markChangelogSeen = vi.fn()
let user: { needsTermsAcceptance?: boolean } | null = {}

vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user })
}))
vi.mock('@/api/changelog', () => ({
    fetchUnseenChangelog: () => fetchUnseenChangelog(),
    markChangelogSeen: (version: string) => markChangelogSeen(version)
}))

const entries = [
    {
        version: '1.48.0',
        publishedAt: '2026-12-11T00:00:00.000Z',
        items: [{ he: 'ב', en: 'b' }]
    },
    {
        version: '1.47.0',
        publishedAt: '2026-12-10T00:00:00.000Z',
        items: [{ he: 'א', en: 'a' }]
    }
]

const renderWhatsNew = () => {
    const client = new QueryClient()
    const wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={client}>
            {children}
        </QueryClientProvider>
    )

    return renderHook(useWhatsNew, { wrapper })
}

describe('useWhatsNew', () => {
    beforeEach(() => {
        vi.resetAllMocks()
        user = {}
        markChangelogSeen.mockResolvedValue(undefined)
    })

    it('opens with the unseen entries and marks the newest as seen on close', async () => {
        fetchUnseenChangelog.mockResolvedValue(entries)
        const { result } = renderWhatsNew()

        await waitFor(() => expect(result.current.isOpen).toBe(true))
        act(() => result.current.dismiss())

        await waitFor(() => expect(result.current.isOpen).toBe(false))
        expect(markChangelogSeen).toHaveBeenCalledWith('1.48.0')
    })

    it('stays closed with no unseen entries', async () => {
        fetchUnseenChangelog.mockResolvedValue([])
        const { result } = renderWhatsNew()

        await waitFor(() => expect(fetchUnseenChangelog).toHaveBeenCalled())
        expect(result.current.isOpen).toBe(false)
    })

    it.each([
        ['logged out', null],
        ['waiting on the terms dialog', { needsTermsAcceptance: true }]
    ])('does not fetch when %s', (_label, state) => {
        user = state
        renderWhatsNew()

        expect(fetchUnseenChangelog).not.toHaveBeenCalled()
    })
})
