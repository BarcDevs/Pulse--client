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
import userEvent from '@testing-library/user-event'

import {
    GoalStatus,
    MilestoneStatus
} from '@/types/goals'

import { GoalDetailPageContent } from '@/components/goals/GoalDetailPageContent'

import { goalsLocales } from '@/locales/goalsLocales'

const state = vi.hoisted(() => ({
    goal: undefined as object | undefined,
    isLoading: false,
    isError: false,
    needsTerms: false
}))
const create = vi.fn()
const complete = vi.fn()

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key,
    useLocale: () => 'en-US'
}))
vi.mock('@/hooks/queries/useGoal', () => ({
    useGoal: () => ({
        data: state.goal,
        isLoading: state.isLoading,
        isError: state.isError,
        error: state.isError ? new Error('boom') : null
    })
}))
vi.mock('@/hooks/mutations/useGoalMutations', () => ({
    useGoalMutations: () => ({
        milestone: {
            create: { mutateAsync: create },
            complete: { mutateAsync: complete }
        }
    })
}))
vi.mock('@/hooks/ui/useRefuseUntilTermsAccepted', () => ({
    useRefuseUntilTermsAccepted: () => () => state.needsTerms
}))

const milestone = (
    id: string,
    order: number,
    status: MilestoneStatus
) => ({
    id,
    goalId: 'g1',
    title: `Step ${id}`,
    order,
    status,
    completedAt: status === MilestoneStatus.COMPLETED
        ? '2026-02-03T10:00:00.000Z'
        : undefined
})

const goal = {
    id: 'g1',
    title: 'Walk daily',
    status: GoalStatus.ACTIVE,
    milestones: [
        milestone('b', 1, MilestoneStatus.ACTIVE),
        milestone('a', 0, MilestoneStatus.COMPLETED)
    ]
}

const openAddMilestone = async () => {
    await userEvent.click(
        screen.getAllByRole('button', { name: goalsLocales.milestones.addButton })[0]
    )
}
const submitMilestone = async (title: string) => {
    await userEvent.type(document.getElementById('milestone-title')!, title)
    const buttons = screen.getAllByRole('button', { name: goalsLocales.milestones.addButton })
    await userEvent.click(buttons.find((button) => button.getAttribute('type') === 'submit')!)
}

beforeEach(() => {
    state.goal = goal
    state.isLoading = false
    state.isError = false
    state.needsTerms = false
    create.mockResolvedValue(milestone('c', 2, MilestoneStatus.LOCKED))
    complete.mockReturnValue(Promise.resolve())
})

describe('goal page', () => {
    it('lists the milestones in their order', () => {
        render(<GoalDetailPageContent goalId={'g1'}/>)

        const titles = screen
            .getAllByRole('heading', { name: /^Step/ })
            .map((heading) => heading.textContent)
        expect(titles).toEqual(['Step a', 'Step b'])
    })

    it('completes the current milestone', async () => {
        render(<GoalDetailPageContent goalId={'g1'}/>)

        await userEvent.click(
            screen.getByRole('button', { name: goalsLocales.detail.markCompletePhase })
        )

        expect(complete).toHaveBeenCalledWith({ goalId: 'g1', milestoneId: 'b' })
    })

    it('invites the user to add the first milestone', () => {
        state.goal = { ...goal, milestones: undefined }

        render(<GoalDetailPageContent goalId={'g1'}/>)

        expect(screen.getByText(goalsLocales.milestones.empty)).toBeInTheDocument()
    })

    it('adds a milestone and closes the window', async () => {
        render(<GoalDetailPageContent goalId={'g1'}/>)
        await openAddMilestone()

        await submitMilestone('Stairs')

        await waitFor(() => expect(create).toHaveBeenCalledWith({
            goalId: 'g1',
            data: expect.objectContaining({ title: 'Stairs' })
        }))
        expect(document.getElementById('milestone-title')).toBeNull()
    })

    it('keeps the window open while the terms are not accepted', async () => {
        state.needsTerms = true
        render(<GoalDetailPageContent goalId={'g1'}/>)
        await openAddMilestone()

        await submitMilestone('Stairs')

        expect(create).not.toHaveBeenCalled()
        expect(document.getElementById('milestone-title')).not.toBeNull()
    })

    it.each([
        ['loading', { isLoading: true }],
        ['failed', { isError: true }],
        ['missing', { goal: undefined }]
    ])('shows no goal while %s', (_name, override) => {
        Object.assign(state, override)

        render(<GoalDetailPageContent goalId={'g1'}/>)

        expect(screen.queryByText('Walk daily')).not.toBeInTheDocument()
    })
})
