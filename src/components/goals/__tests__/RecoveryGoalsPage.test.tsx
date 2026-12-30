import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    fireEvent,
    render,
    screen,
    waitFor
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import {
    Goal,
    GoalCategory,
    GoalStatus
} from '@/types/goals'

import { RecoveryGoalsPageContent } from '@/components/goals/RecoveryGoalsPageContent'

import { globalLocales } from '@/locales/globalLocales'
import { goalsLocales } from '@/locales/goalsLocales'

const goals = vi.hoisted(() => ({
    list: [] as object[],
    isLoading: false,
    isError: false,
    isPending: false,
    addGoal: vi.fn(),
    updateGoal: vi.fn(),
    deleteGoal: vi.fn(),
    activateGoal: vi.fn(),
    pauseGoal: vi.fn(),
    abandonGoal: vi.fn(),
    reopenGoal: vi.fn(),
    restoreGoal: vi.fn()
}))

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string, values?: object) =>
        [key, ...Object.values(values ?? {})].join(' '),
    useLocale: () => 'en-US'
}))
vi.mock('@/context/GoalsContext', () => ({
    useGoalsContext: () => ({
        ...goals,
        goals: goals.list,
        error: goals.isError ? new Error('boom') : null
    })
}))
vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: { id: 'u1' } })
}))
vi.mock('@/components/goals/GoalStatsSection', () => ({ GoalStatsSection: () => null }))
vi.mock('@/components/goals/GoalInsightsSection', () => ({ GoalInsightsSection: () => null }))

const createGoal = (overrides: Partial<Goal>): Goal => ({
    id: 'g1',
    profileId: 'p',
    title: 'Walk daily',
    description: 'Around the block',
    category: GoalCategory.PHYSICAL,
    status: GoalStatus.ACTIVE,
    targetDate: null,
    isPrimary: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-05T12:00:00.000Z',
    ...overrides
})

const openMenu = () => userEvent.click(
    screen.getByRole('button', { name: globalLocales.a11y.moreActions })
)
const choose = (name: string) => userEvent.click(
    screen.getByRole('menuitem', { name })
)

beforeEach(() => {
    goals.list = [createGoal({})]
    goals.isLoading = false
    goals.isError = false
    goals.isPending = false
})

describe('recovery goals page', () => {
    it('shows each goal with a link to its page', () => {
        render(<RecoveryGoalsPageContent/>)

        const link = screen.getByRole('link', { name: /Walk daily/ })
        expect(link).toHaveAttribute('href', expect.stringContaining('g1'))
        expect(screen.getByText('Around the block')).toBeInTheDocument()
    })

    it('shows no goals while loading', () => {
        goals.isLoading = true

        render(<RecoveryGoalsPageContent/>)

        expect(screen.queryByText('Walk daily')).not.toBeInTheDocument()
    })

    it('shows no goals when loading failed', () => {
        goals.isError = true

        render(<RecoveryGoalsPageContent/>)

        expect(screen.queryByText('Walk daily')).not.toBeInTheDocument()
    })

    it('adds a goal from the form', async () => {
        render(<RecoveryGoalsPageContent/>)
        await userEvent.click(screen.getByText(goalsLocales.overview.addGoalPlaceholder))

        await userEvent.type(document.getElementById('goal-title')!, 'Swim weekly')
        await userEvent.click(
            screen.getByRole('button', { name: goalsLocales.categoryLabels[GoalCategory.PHYSICAL] })
        )
        await userEvent.click(screen.getByTestId('goal-form-submit'))

        await waitFor(() => expect(goals.addGoal).toHaveBeenCalledWith(
            expect.objectContaining({ title: 'Swim weekly' })
        ))
        expect(screen.queryByTestId('goal-form-submit')).not.toBeInTheDocument()
    })

    it('edits a goal from its menu, starting from the current values', async () => {
        render(<RecoveryGoalsPageContent/>)
        await openMenu()
        await choose(goalsLocales.goalActions.edit)

        const title = document.getElementById('goal-title') as HTMLInputElement
        expect(title.value).toBe('Walk daily')
        fireEvent.change(title, { target: { value: 'Walk twice' } })
        await userEvent.click(screen.getByTestId('goal-form-submit'))

        await waitFor(() => expect(goals.updateGoal).toHaveBeenCalledWith(
            'g1',
            expect.objectContaining({ title: 'Walk twice' })
        ))
    })

    it('deletes a goal only after confirming', async () => {
        render(<RecoveryGoalsPageContent/>)
        await openMenu()
        await choose(goalsLocales.goalActions.delete)
        expect(goals.deleteGoal).not.toHaveBeenCalled()

        await userEvent.click(
            screen.getByRole('button', { name: goalsLocales.goalActions.delete })
        )

        expect(goals.deleteGoal).toHaveBeenCalledWith('g1')
    })

    it('pauses an active goal from its menu', async () => {
        render(<RecoveryGoalsPageContent/>)
        await openMenu()

        await choose(goalsLocales.goalActions.pause)

        expect(goals.pauseGoal).toHaveBeenCalledWith('g1')
    })

    it('shows the next step and progress of an active goal', () => {
        goals.list = [createGoal({
            nextMilestone: 'Climb stairs',
            progress: 50
        } as Partial<Goal>)]

        render(<RecoveryGoalsPageContent/>)

        expect(screen.getByText(`${goalsLocales.activeFooter.nextMilestone} Climb stairs`)).toBeInTheDocument()
    })

    it('filters by status from the filter button', async () => {
        render(<RecoveryGoalsPageContent/>)
        await userEvent.click(screen.getByText(goalsLocales.overview.filterButton))
        expect(screen.getByRole('link', { name: /Walk daily/ })).toBeInTheDocument()

        await userEvent.click(document.getElementById(`status-${GoalStatus.ACTIVE}`)!)

        await waitFor(() => expect(
            screen.queryByRole('link', { name: /Walk daily/ })
        ).not.toBeInTheDocument())
    })
})
