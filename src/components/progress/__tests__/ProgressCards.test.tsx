import {
    afterEach,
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

import {
    GoalCategory,
    GoalStatus
} from '@/types/goals'

import { ProgressMilestones } from '@/components/progress/Milestones'
import { RecoveryInsight } from '@/components/progress/RecoveryInsight'
import { ProgressStatsCharts } from '@/components/progress/stats/ProgressStatsCharts'

import { progressLocales } from '@/locales/progressLocales'

const state = vi.hoisted(() => ({
    goals: {
        data: [] as object[],
        isLoading: false,
        isError: false,
        error: null as Error | null
    },
    goalStats: {
        data: undefined as object | undefined,
        isLoading: false,
        isError: false
    },
    checkInStats: {
        data: undefined as object | undefined,
        isLoading: false,
        isError: false
    },
    checkIns: {
        data: [] as object[],
        isLoading: false
    },
    latestCheckIn: undefined as object | undefined
}))

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string, values?: object) =>
        [key, ...Object.values(values ?? {})].join(' '),
    useLocale: () => 'en-US'
}))
vi.mock('@/hooks/queries/useGoals', () => ({
    useGoals: () => state.goals
}))
vi.mock('@/hooks/queries/useRecoveryGoalsStats', () => ({
    useRecoveryGoalsStats: () => state.goalStats
}))
vi.mock('@/hooks/queries/useCheckInStats', () => ({
    useCheckInStats: () => state.checkInStats
}))
vi.mock('@/hooks/queries/useCheckIns', () => ({
    useCheckIns: () => state.checkIns
}))
vi.mock('@/hooks/queries/useCheckInChartData', () => ({
    useCheckInChartData: () => ({
        chartData: [],
        isLoading: false,
        isError: false,
        previousPoint: null
    })
}))
vi.mock('@/hooks/queries/useLatestCheckIn', () => ({
    useLatestCheckIn: () => ({ latestCheckIn: state.latestCheckIn })
}))

const goal = (
    id: string,
    progress: number,
    status: GoalStatus = GoalStatus.ACTIVE
) => ({
    id,
    title: `Goal ${id}`,
    status,
    progress,
    nextMilestone: `Next ${id}`,
    category: GoalCategory.PHYSICAL,
    milestones: []
})

const checkInOn = (daysAgo: number) => {
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)
    const pad = (part: number) => String(part).padStart(2, '0')

    return {
        checkInDate: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
    }
}

beforeEach(() => {
    state.goals = {
        data: [goal('a', 10), goal('b', 90)],
        isLoading: false,
        isError: false,
        error: null
    }
    state.goalStats = {
        data: {
            goals: { active: 2, completed: 1 },
            milestones: {
                completed: 3,
                totalCreated: 8,
                active: 2,
                completionRate: 0.375
            }
        },
        isLoading: false,
        isError: false
    }
    state.checkInStats = {
        data: {
            currentStreak: 2,
            longestStreak: 9,
            averageMoodScore: 7,
            averagePainLevel: 3.25,
            averageEnergyLevel: 6,
            moodTrend: [],
            painTrend: []
        },
        isLoading: false,
        isError: false
    }
    state.checkIns = {
        data: [checkInOn(0), checkInOn(1), checkInOn(40)],
        isLoading: false
    }
    state.latestCheckIn = undefined
})

afterEach(() => {
    vi.useRealTimers()
})

describe('progress stats', () => {
    it('shows the streak and counts only check-ins from the last 14 days', () => {
        render(<ProgressStatsCharts/>)

        expect(screen.getByText(`${progressLocales.stats.streak.checkedIn} 2`)).toBeInTheDocument()
        expect(screen.getByText(`${progressLocales.stats.streak.personalBest} 9`)).toBeInTheDocument()
    })

    it('summarises milestones across goals with the next step of the furthest goal', () => {
        render(<ProgressStatsCharts/>)

        expect(screen.getByText(`${progressLocales.stats.milestones.outOf} 8`)).toBeInTheDocument()
        expect(screen.getByText(`${progressLocales.stats.milestones.percentComplete} 38`)).toBeInTheDocument()
        expect(screen.getByText(`${progressLocales.stats.milestones.upcomingCount} 3`)).toBeInTheDocument()
        expect(screen.getByText('Next b')).toBeInTheDocument()
    })

    it('shows the weekly averages out of ten', () => {
        render(<ProgressStatsCharts/>)

        expect(screen.getByText('7.0')).toBeInTheDocument()
        expect(screen.getByText('3.3')).toBeInTheDocument()
        expect(screen.getByText('6.0')).toBeInTheDocument()
    })

    it('shows dashes and zeros when the stats could not be loaded', () => {
        state.checkInStats = {
            data: undefined,
            isLoading: false,
            isError: true
        }
        state.goalStats = {
            data: undefined,
            isLoading: false,
            isError: true
        }

        render(<ProgressStatsCharts/>)

        expect(screen.getByText(`${progressLocales.stats.streak.personalBest} -`)).toBeInTheDocument()
        expect(screen.getByText(`${progressLocales.stats.milestones.outOf} 0`)).toBeInTheDocument()
        expect(screen.getAllByText('-')).toHaveLength(3)
    })

    it('shows placeholders instead of numbers while loading', () => {
        state.checkInStats = {
            data: undefined,
            isLoading: true,
            isError: false
        }
        state.goalStats = {
            data: undefined,
            isLoading: true,
            isError: false
        }

        render(<ProgressStatsCharts/>)

        expect(screen.queryByText(progressLocales.stats.streak.label)).not.toBeInTheDocument()
        expect(screen.queryByText(progressLocales.wellness.label)).not.toBeInTheDocument()
    })

    it('titles the three trend charts', () => {
        render(<ProgressStatsCharts/>)

        expect(screen.getByText(progressLocales.charts.moodTrendChart.title)).toBeInTheDocument()
        expect(screen.getByText(progressLocales.charts.painIntensityChart.title)).toBeInTheDocument()
        expect(screen.getByText(progressLocales.charts.energyLevelChart.title)).toBeInTheDocument()
    })
})

describe('ProgressMilestones', () => {
    it('lists the active goals, furthest first', () => {
        state.goals.data = [goal('a', 10), goal('b', 90), goal('c', 50, GoalStatus.PAUSED)]

        render(<ProgressMilestones/>)

        expect(screen.getAllByRole('heading', { level: 4 }).map((item) => item.textContent))
            .toEqual(['Goal b', 'Goal a'])
        expect(screen.queryByRole('link')).not.toBeInTheDocument()
    })

    it('shows four goals and links to the rest', () => {
        state.goals.data = ['1', '2', '3', '4', '5'].map((id) => goal(id, Number(id)))

        render(<ProgressMilestones/>)

        expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4)
        expect(screen.getByRole('link', { name: `${progressLocales.milestones.seeAll} 5` }))
            .toBeInTheDocument()
    })

    it('says when there are no active goals', () => {
        state.goals.data = []

        render(<ProgressMilestones/>)

        expect(screen.getByText(progressLocales.milestones.empty)).toBeInTheDocument()
    })

    it.each([
        ['loading', { isLoading: true }],
        ['failed', {
            isError: true,
            error: new Error('boom')
        }]
    ])('shows no goals while %s', (_name, override) => {
        Object.assign(state.goals, override)

        render(<ProgressMilestones/>)

        expect(screen.queryByRole('heading', { level: 4 })).not.toBeInTheDocument()
    })
})

describe('RecoveryInsight', () => {
    it('shows the first insight of the latest check-in', () => {
        state.latestCheckIn = {
            insights: [{
                title: 'Rest',
                content: 'Sleep more'
            }]
        }

        render(<RecoveryInsight/>)

        expect(screen.getByText('Sleep more')).toBeInTheDocument()
        expect(screen.getByText('Rest')).toBeInTheDocument()
    })

    it('says when there is no insight yet', () => {
        render(<RecoveryInsight/>)

        expect(screen.getByText(progressLocales.insight.emptyInsight)).toBeInTheDocument()
    })
})
