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
import { render, screen } from '@testing-library/react'

import type { Goal } from '@/types/goals'

import { GoalDetailBreadcrumb } from '@/components/goals/GoalDetailBreadcrumb'

import { fetchGoal } from '@/api/goals'
import { goalsLocales } from '@/locales/goalsLocales'

vi.mock(
    'next-intl',
    () => ({
        useTranslations: () => (key: string) => key
    })
)

vi.mock(
    '@/api/goals',
    () => ({
        fetchGoal: vi.fn()
    })
)

vi.mock(
    '@/context/AuthContext',
    () => ({
        useAuth: () => ({ setNetworkError: vi.fn() })
    })
)

const goal = { id: 'goal-1', title: 'Walk daily' } as Goal

const renderBreadcrumb = (client: QueryClient) =>
    render(
        <QueryClientProvider client={client}>
            <GoalDetailBreadcrumb goalId={goal.id}/>
        </QueryClientProvider>
    )

describe('GoalDetailBreadcrumb', () => {
    let resolveGoal: (value: Goal) => void
    let client: QueryClient

    beforeEach(() => {
        client = new QueryClient({
            defaultOptions: { queries: { retry: false } }
        })
        vi.mocked(fetchGoal).mockReturnValue(
            new Promise<Goal>(resolve => {
                resolveGoal = resolve
            })
        )
    })

    it('shows the goal title once the goal loads', async () => {
        renderBreadcrumb(client)
        expect(screen.getByText(goalsLocales.header.title)).toBeInTheDocument()
        expect(screen.queryByText(goal.title)).not.toBeInTheDocument()

        resolveGoal?.(goal)

        expect(await screen.findByText(goal.title)).toBeInTheDocument()
    })

    it('shows a cached goal title at once', async () => {
        const first = renderBreadcrumb(client)
        resolveGoal?.(goal)
        await screen.findByText(goal.title)
        first.unmount()

        renderBreadcrumb(client)

        expect(screen.getByText(goal.title)).toBeInTheDocument()
    })
})
