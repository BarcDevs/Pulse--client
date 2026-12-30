import {
    type ReactNode,
    useContext
} from 'react'

import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    renderHook
} from '@testing-library/react'

import { MilestoneStatus } from '@/types/goals'

import {
    GoalMilestonesContext,
    GoalMilestonesProvider
} from '@/context/GoalMilestonesContext'

import { createDeferred } from '@/__tests__/helpers/deferred'

const create = vi.fn()
const complete = vi.fn()
const toastError = vi.fn()

vi.mock('sonner', () => ({
    toast: { error: (...args: unknown[]) => toastError(...args) }
}))
vi.mock('@/hooks/mutations/useGoalMutations', () => ({
    useGoalMutations: () => ({
        milestone: {
            create: { mutateAsync: create },
            complete: { mutateAsync: complete }
        }
    })
}))

const milestone = (
    id: string,
    status: MilestoneStatus,
    order: number
) => ({
    id,
    goalId: 'g1',
    title: id,
    status,
    order,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z'
})

const render = (initial: ReturnType<typeof milestone>[]) => renderHook(
    () => useContext(GoalMilestonesContext)!,
    {
        wrapper: ({ children }: { children: ReactNode }) => (
            <GoalMilestonesProvider
                goalId={'g1'}
                initialMilestones={initial}
            >
                {children}
            </GoalMilestonesProvider>
        )
    }
)

const startAdd = async (
    result: ReturnType<typeof render>['result'],
    title: string
) => {
    await act(async () => {
        result.current.addMilestoneOptimistic({ title }).catch(() => {})
    })
}

describe('GoalMilestonesProvider', () => {
    it.each([
        ['the first', [], MilestoneStatus.ACTIVE],
        ['after a completed one', [milestone('a', MilestoneStatus.COMPLETED, 0)], MilestoneStatus.ACTIVE],
        ['after an open one', [milestone('a', MilestoneStatus.ACTIVE, 0)], MilestoneStatus.LOCKED]
    ])('adds %s milestone with the right status', async (_name, initial, status) => {
        const server = createDeferred<object>()
        create.mockReturnValue(server.promise)
        const { result } = render(initial)

        await startAdd(result, 'Stairs')

        const added = result.current.milestones.at(-1)!
        expect(added.title).toBe('Stairs')
        expect(added.status).toBe(status)
        expect(added.order).toBe(initial.length)
        // React holds every optimistic update while an action is still pending
        await act(async () => server.resolve(milestone('m1', status, initial.length)))
    })

    it('reports a failed add and drops the placeholder', async () => {
        const server = createDeferred<object>()
        create.mockReturnValue(server.promise)
        const { result } = render([])
        let added: Promise<void> = Promise.resolve()
        await act(async () => {
            added = result.current.addMilestoneOptimistic({ title: 'x' })
            added.catch(() => {})
        })

        await act(async () => server.reject(new Error('boom')))

        await expect(added).rejects.toThrow('boom')
        expect(toastError).toHaveBeenCalled()
        expect(result.current.milestones).toEqual([])
    })

    it('completes a milestone and unlocks the next one while saving', async () => {
        const server = createDeferred<void>()
        complete.mockReturnValue(server.promise)
        const { result } = render([
            milestone('a', MilestoneStatus.ACTIVE, 0),
            milestone('b', MilestoneStatus.LOCKED, 1)
        ])

        await act(async () => result.current.completeMilestoneOptimistic('a'))

        expect(result.current.milestones.map((item) => item.status)).toEqual([
            MilestoneStatus.COMPLETED,
            MilestoneStatus.ACTIVE
        ])
        expect(complete).toHaveBeenCalledWith({ goalId: 'g1', milestoneId: 'a' })
        await act(async () => server.resolve())
    })

    it('restores the statuses when completing fails', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => {})
        const server = createDeferred<void>()
        complete.mockReturnValue(server.promise)
        const { result } = render([milestone('a', MilestoneStatus.ACTIVE, 0)])
        await act(async () => result.current.completeMilestoneOptimistic('a'))

        await act(async () => server.reject(new Error('boom')))

        expect(result.current.milestones[0].status).toBe(MilestoneStatus.ACTIVE)
    })

    // Known bug: the temp id counter is advanced both by the add handler and by
    // the optimistic reducer, so the server milestone never replaces the
    // placeholder. Turn into a plain `it` when fixed
    it.fails('swaps the placeholder for the saved milestone while another add is pending', async () => {
        const first = createDeferred<object>()
        // Never settles, so this test stays last in the file
        create
            .mockReturnValueOnce(first.promise)
            .mockReturnValueOnce(new Promise(() => {}))
        const { result } = render([])
        await startAdd(result, 'one')
        await startAdd(result, 'two')

        await act(async () => first.resolve(milestone('m1', MilestoneStatus.ACTIVE, 0)))

        expect(result.current.milestones.map((item) => item.id)).toContain('m1')
    })
})
