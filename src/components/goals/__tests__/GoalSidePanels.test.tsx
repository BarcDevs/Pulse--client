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

import {
    Goal,
    GoalCategory,
    GoalStatus
} from '@/types/goals'

import { GoalCard } from '@/components/goals/cards/GoalCard'
import { GoalInsightsSection } from '@/components/goals/GoalInsightsSection'
import { GoalStatsSection } from '@/components/goals/GoalStatsSection'
import { NewGoalFloatingButton } from '@/components/goals/NewGoalFloatingButton'

import { goalsLocales } from '@/locales/goalsLocales'

const state = vi.hoisted(() => ({
    locale: 'en-US',
    milestones: { activeMilestones: 3, isError: false },
    checkIns: {
        data: [] as object[],
        isLoading: false,
        isError: false
    }
}))

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string, values?: object) =>
        [key, ...Object.values(values ?? {})].join(' '),
    useLocale: () => state.locale
}))
vi.mock('@/hooks/queries/useMilestones', () => ({
    useMilestones: () => state.milestones
}))
vi.mock('@/hooks/queries/useCheckIns', () => ({
    useCheckIns: () => state.checkIns
}))
vi.mock('@/context/GoalsContext', () => ({
    useGoalsContext: () => ({ isPending: false })
}))

const goal: Goal = {
    id: 'g1',
    profileId: 'p',
    title: 'Walk daily',
    description: null,
    category: GoalCategory.PHYSICAL,
    status: GoalStatus.PAUSED,
    targetDate: null,
    isPrimary: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-05T12:00:00.000Z'
}

beforeEach(() => {
    state.locale = 'en-US'
    state.milestones = { activeMilestones: 3, isError: false }
    state.checkIns = {
        data: [],
        isLoading: false,
        isError: false
    }
})

describe('GoalStatsSection', () => {
    it('shows how many milestones are active', () => {
        render(<GoalStatsSection/>)

        expect(screen.getByText('3')).toBeInTheDocument()
    })

    it('says when the count could not be loaded', () => {
        state.milestones = { activeMilestones: 0, isError: true }

        render(<GoalStatsSection/>)

        expect(screen.queryByText('0')).not.toBeInTheDocument()
    })
})

describe('GoalInsightsSection', () => {
    it('explains that there are no insights yet', () => {
        render(<GoalInsightsSection/>)

        expect(screen.getByText(goalsLocales.insights.emptyState)).toBeInTheDocument()
    })

    it('shows the insights of the latest check-in', () => {
        state.checkIns.data = [{
            insights: [{
                id: 'i1',
                type: 'recommendation',
                title: 'Rest more',
                content: 'Sleep helps'
            }]
        }]

        render(<GoalInsightsSection/>)

        expect(screen.queryByText(goalsLocales.insights.emptyState)).not.toBeInTheDocument()
    })
})

describe('NewGoalFloatingButton', () => {
    it('starts a new goal', () => {
        const onClick = vi.fn()
        render(<NewGoalFloatingButton onClickAction={onClick}/>)

        screen.getByRole('button', { name: goalsLocales.overview.newGoalButton }).click()

        expect(onClick).toHaveBeenCalled()
    })
})

describe('paused goal card', () => {
    it('shows the date the goal was paused', () => {
        render(
            <GoalCard
                goal={goal}
                onEditAction={vi.fn()}
            />
        )

        expect(screen.getByText(/Jan 5/)).toBeInTheDocument()
    })

    // Known bug: the date is always formatted in English. Turn into a plain
    // `it` when fixed
    it.fails('writes the date in the reader language', () => {
        state.locale = 'he-IL'

        render(
            <GoalCard
                goal={goal}
                onEditAction={vi.fn()}
            />
        )

        expect(screen.queryByText(/Jan 5/)).not.toBeInTheDocument()
    })
})
