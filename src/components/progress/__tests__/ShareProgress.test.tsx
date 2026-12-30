import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    render,
    screen
} from '@testing-library/react'

import { ProgressPageContent } from '@/components/progress/ProgressPageContent'
import { ShareProgressMoodChart } from '@/components/progress/share/ShareProgressMoodChart'

import {
    DRAFT_KEYS,
    getDraft
} from '@/utils/communityDraft'

import { ROUTES } from '@/constants/routes'

import { progressLocales } from '@/locales/progressLocales'

const state = vi.hoisted(() => ({
    isCapturing: false
}))
const push = vi.fn()
const share = vi.fn()
const download = vi.fn()

vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string, values?: object) =>
        [key, ...Object.values(values ?? {})].join(' '),
    useLocale: () => 'en-US'
}))
vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({
        user: {
            id: 'u1',
            firstName: 'Dana',
            lastName: 'Levi'
        }
    })
}))
vi.mock('@/context/CheckInContext', () => ({
    useCheckIn: () => ({ isPending: false, hasSavedCheckIn: false })
}))
vi.mock('@/hooks/queries/useCheckInStats', () => ({
    useCheckInStats: () => ({
        data: {
            currentStreak: 4,
            longestStreak: 9,
            averageMoodScore: 7,
            averagePainLevel: 3,
            moodTrend: [],
            painTrend: []
        }
    })
}))
vi.mock('@/hooks/queries/useRecoveryGoalsStats', () => ({
    useRecoveryGoalsStats: () => ({ data: { milestones: { completed: 5 } } })
}))
vi.mock('@/hooks/ui/useShareProgress', () => ({
    useShareProgress: () => ({
        shareRef: { current: null },
        isCapturing: state.isCapturing,
        share,
        download
    })
}))
vi.mock('@/components/progress/stats/ProgressStatsCharts', () => ({ ProgressStatsCharts: () => null }))
vi.mock('@/components/progress/Milestones', () => ({ ProgressMilestones: () => null }))
vi.mock('@/components/progress/RecoveryInsight', () => ({ RecoveryInsight: () => null }))

const openShare = () => {
    render(<ProgressPageContent/>)
    act(() => {
        window.dispatchEvent(new Event('pulse:share-progress'))
    })
}
const button = (name: string) => screen.getByRole('button', { name })

beforeEach(() => {
    localStorage.clear()
    state.isCapturing = false
})

describe('sharing progress', () => {
    it('shows the card with the streak, mood, milestones and name', () => {
        openShare()

        expect(screen.getByText('7.0')).toBeInTheDocument()
        expect(screen.getByText('5')).toBeInTheDocument()
        expect(screen.getByText('Dana Levi', { exact: false })).toBeInTheDocument()
    })

    it('downloads and shares the card', () => {
        openShare()

        act(() => button(progressLocales.share.download).click())
        act(() => button(progressLocales.share.share).click())

        expect(download).toHaveBeenCalled()
        expect(share).toHaveBeenCalled()
    })

    it('drafts a community post and opens the community', () => {
        openShare()

        act(() => button(progressLocales.share.shareToCommunity).click())

        expect(getDraft(DRAFT_KEYS.newPost('u1'))?.type).toBe('newPost')
        expect(push).toHaveBeenCalledWith(ROUTES.COMMUNITY)
    })

    it('blocks the buttons while the image is being made', () => {
        state.isCapturing = true

        openShare()

        expect(button(progressLocales.share.shareToCommunity)).toBeDisabled()
    })
})

describe('ShareProgressMoodChart', () => {
    it('says when there is no mood data', () => {
        render(<ShareProgressMoodChart moodTrend={[]}/>)

        expect(screen.getByText(progressLocales.share.noMoodData)).toBeInTheDocument()
    })
})
