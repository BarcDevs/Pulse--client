import type { ReactNode } from 'react'
import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    renderHook,
    waitFor
} from '@testing-library/react'

import {
    GoalCategory,
    GoalStatus
} from '@/types/goals'

import {
    GoalsProvider,
    useGoalsContext
} from '@/context/GoalsContext'

import { createDeferred } from '@/__tests__/helpers/deferred'

const goalApi = vi.hoisted(() => ({
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    activate: vi.fn(),
    pause: vi.fn(),
    abandon: vi.fn(),
    reopen: vi.fn(),
    restore: vi.fn()
}))
const query = vi.hoisted(() => ({ data: [] as object[] }))
const toast = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }))

vi.mock('sonner', () => ({ toast }))
vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }))
vi.mock('@/hooks/queries/useGoals', () => ({
    useGoals: () => ({
        data: query.data,
        isLoading: false,
        isError: false,
        error: null
    })
}))
vi.mock('@/hooks/mutations/useGoalMutations', () => ({
    useGoalMutations: () => ({
        goal: Object.fromEntries(
            Object.entries(goalApi).map(([name, mutateAsync]) => [name, { mutateAsync }])
        )
    })
}))

const goal = {
    id: 'g1',
    title: 'Walk',
    status: GoalStatus.ACTIVE,
    category: GoalCategory.PHYSICAL,
    isPrimary: false,
    createdAt: '2026-01-01T00:00:00.000Z'
}
const render = () => renderHook(useGoalsContext, {
    wrapper: ({ children }: { children: ReactNode }) => (
        <GoalsProvider>
            {children}
        </GoalsProvider>
    )
})
const titles = (result: ReturnType<typeof render>['result']) =>
    result.current.goals.map((item) => item.title)

beforeEach(() => {
    query.data = [goal]
})

describe('GoalsProvider', () => {
    it('shows a new goal before the server answers, then the saved one', async () => {
        const first = createDeferred<object>()
        const second = createDeferred<object>()
        goalApi.create
            .mockReturnValueOnce(first.promise)
            .mockReturnValueOnce(second.promise)
        const { result } = render()

        await act(async () => void result.current.addGoal({ title: 'Swim' } as never))
        await act(async () => void result.current.addGoal({ title: 'Run' } as never))

        expect(titles(result)).toEqual(expect.arrayContaining(['Swim', 'Run', 'Walk']))

        await act(async () => first.resolve({
            ...goal,
            id: 'g2',
            title: 'Swim'
        }))

        expect(result.current.goals.map((item) => item.id)).toContain('g2')
        await act(async () => second.resolve({
            ...goal,
            id: 'g3',
            title: 'Run'
        }))
    })

    it('removes the placeholder and offers a retry when creating fails', async () => {
        goalApi.create.mockRejectedValue(new Error('boom'))
        const { result } = render()

        await act(async () => void result.current.addGoal({ title: 'Swim' } as never))

        await waitFor(() => expect(toast.error).toHaveBeenCalled())
        expect(titles(result)).toEqual(['Walk'])
        await act(async () => toast.error.mock.calls[0][1].action.onClick())
        expect(goalApi.create).toHaveBeenCalledTimes(2)
    })

    it('shows an edit while it is being saved', async () => {
        const server = createDeferred<object>()
        goalApi.update.mockReturnValue(server.promise)
        const { result } = render()

        await act(async () => void result.current.updateGoal('g1', { title: 'Hike' }))

        expect(titles(result)).toEqual(['Hike'])
        expect(goalApi.update).toHaveBeenCalledWith({ goalId: 'g1', data: { title: 'Hike' } })
        await act(async () => server.resolve({ ...goal, title: 'Hike' }))
        expect(toast.success).toHaveBeenCalled()
    })

    it('hides a goal while it is being deleted and restores it on failure', async () => {
        const server = createDeferred<object>()
        goalApi.delete.mockReturnValue(server.promise)
        const { result } = render()

        await act(async () => void result.current.deleteGoal('g1'))
        expect(result.current.goals).toEqual([])

        await act(async () => server.reject(new Error('boom')))

        expect(titles(result)).toEqual(['Walk'])
    })

    it.each([
        ['activateGoal', 'activate', GoalStatus.ACTIVE],
        ['pauseGoal', 'pause', GoalStatus.PAUSED],
        ['abandonGoal', 'abandon', GoalStatus.ABANDONED],
        ['reopenGoal', 'reopen', GoalStatus.ACTIVE],
        ['restoreGoal', 'restore', GoalStatus.ACTIVE]
    ] as const)('%s changes the status at once', async (action, mutation, status) => {
        query.data = [{ ...goal, status: GoalStatus.COMPLETED }]
        const server = createDeferred<object>()
        goalApi[mutation].mockReturnValue(server.promise)
        const { result } = render()

        await act(async () => void result.current[action]('g1'))

        expect(result.current.goals[0].status).toBe(status)
        expect(goalApi[mutation]).toHaveBeenCalledWith('g1')
        await act(async () => server.resolve({ ...goal, status }))
    })

    it('fails without its provider', () => {
        vi.spyOn(console, 'error').mockImplementation(() => {})

        expect(() => renderHook(useGoalsContext))
            .toThrow('useGoalsContext must be used within GoalsProvider')
    })
})
