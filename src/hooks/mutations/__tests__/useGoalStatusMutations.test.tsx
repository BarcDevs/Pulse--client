import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { act } from '@testing-library/react'

import { GoalStatus } from '@/types/goals'

import { useGoalMutations } from '@/hooks/mutations/useGoalMutations'

import { recoveryGoalsQueryKeys } from '@/constants/queryKeys'

import {
    invalidatedKeys,
    renderQueryHook
} from '@/__tests__/helpers/queryHarness'

const api = vi.hoisted(() => ({
    completeMilestone: vi.fn(),
    createGoal: vi.fn(),
    createMilestone: vi.fn(),
    deleteGoal: vi.fn(),
    deleteMilestone: vi.fn(),
    updateGoal: vi.fn(),
    updateMilestone: vi.fn()
}))

vi.mock('@/api/goals', () => api)

const render = () => renderQueryHook(useGoalMutations)
const listAndGoal = [
    recoveryGoalsQueryKeys.all,
    recoveryGoalsQueryKeys.goal('g1')
]

describe('goal mutations', () => {
    it('sends the target date as a UTC timestamp on create', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.goal.create.mutateAsync({
            title: 'Walk',
            targetDate: '2027-01-05'
        } as never))

        expect(api.createGoal).toHaveBeenCalledWith({
            title: 'Walk',
            targetDate: '2027-01-05T00:00:00.000Z'
        })
        expect(invalidatedKeys(invalidate)).toEqual([recoveryGoalsQueryKeys.all])
    })

    it('omits an empty target date on create', async () => {
        const { result } = render()

        await act(() => result.current.goal.create.mutateAsync({
            title: 'Walk',
            targetDate: ''
        } as never))

        expect(api.createGoal).toHaveBeenCalledWith({
            title: 'Walk',
            targetDate: undefined
        })
    })

    it('passes an emptied target date through on update so it can be cleared', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.goal.update.mutateAsync({
            goalId: 'g1',
            data: { targetDate: '' }
        }))

        expect(api.updateGoal).toHaveBeenCalledWith('g1', { targetDate: '' })
        expect(invalidatedKeys(invalidate)).toEqual(listAndGoal)
    })

    it.each([
        ['activate', GoalStatus.ACTIVE],
        ['pause', GoalStatus.PAUSED],
        ['abandon', GoalStatus.ABANDONED],
        ['reopen', GoalStatus.ACTIVE],
        ['restore', GoalStatus.ACTIVE]
    ] as const)('%s sets the status and refreshes list and goal', async (action, status) => {
        const { result, invalidate } = render()

        await act(() => result.current.goal[action].mutateAsync('g1'))

        expect(api.updateGoal).toHaveBeenCalledWith('g1', { status })
        expect(invalidatedKeys(invalidate)).toEqual(listAndGoal)
    })

    it('deletes a goal and refreshes the list', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.goal.delete.mutateAsync('g1'))

        expect(api.deleteGoal.mock.calls[0][0]).toBe('g1')
        expect(invalidatedKeys(invalidate)).toEqual([recoveryGoalsQueryKeys.all])
    })

    it('updates a milestone and refreshes goal and list', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.milestone.update.mutateAsync({
            goalId: 'g1',
            milestoneId: 'm1',
            data: { title: 'Stairs' } as never
        }))

        expect(api.updateMilestone).toHaveBeenCalledWith('g1', 'm1', { title: 'Stairs' })
        expect(invalidatedKeys(invalidate)).toContainEqual(recoveryGoalsQueryKeys.goal('g1'))
    })

    it('completes a milestone and refreshes goal and list', async () => {
        const { result, invalidate } = render()

        await act(() => result.current.milestone.complete.mutateAsync({
            goalId: 'g1',
            milestoneId: 'm1'
        }))

        expect(api.completeMilestone).toHaveBeenCalledWith('g1', 'm1')
        expect(invalidatedKeys(invalidate)).toContainEqual(recoveryGoalsQueryKeys.all)
    })
})
