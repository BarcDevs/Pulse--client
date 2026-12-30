import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    render,
    screen,
    waitFor
} from '@testing-library/react'

import { ProgressPageContent } from '@/components/progress/ProgressPageContent'

const checkIn = vi.hoisted(() => ({ isPending: false, hasSavedCheckIn: false }))

vi.mock('next/navigation', () => ({
    useRouter: () => ({ push: vi.fn() })
}))
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))
vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: null })
}))
vi.mock('@/context/CheckInContext', () => ({
    useCheckIn: () => checkIn
}))
vi.mock('@/hooks/queries/useCheckInStats', () => ({
    useCheckInStats: () => ({ data: undefined })
}))
vi.mock('@/hooks/queries/useRecoveryGoalsStats', () => ({
    useRecoveryGoalsStats: () => ({ data: undefined })
}))
vi.mock('@/components/progress/stats/ProgressStatsCharts', () => ({
    ProgressStatsCharts: () => null
}))
vi.mock('@/components/progress/Milestones', () => ({
    ProgressMilestones: () => null
}))
vi.mock('@/components/progress/RecoveryInsight', () => ({
    RecoveryInsight: () => null
}))
vi.mock('@/components/checkIn/sections/Quote', () => ({
    CheckInQuote: () => <blockquote>quote</blockquote>
}))

describe('ProgressPageContent quote', () => {
    beforeEach(() => {
        checkIn.hasSavedCheckIn = false
        checkIn.isPending = false
        window.scrollTo = vi.fn()
    })

    it('starts at the top when arriving from a save, so the header does not cover the quote', async () => {
        checkIn.hasSavedCheckIn = true
        render(<ProgressPageContent/>)

        await waitFor(() => expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 }))
    })

    it('shows the quote once a check-in is saved', () => {
        checkIn.hasSavedCheckIn = true
        render(<ProgressPageContent/>)

        expect(screen.getByText('quote')).toBeInTheDocument()
    })

    it('shows no quote without a saved check-in', () => {
        render(<ProgressPageContent/>)

        expect(screen.queryByText('quote')).not.toBeInTheDocument()
    })
})
