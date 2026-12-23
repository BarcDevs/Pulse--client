import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    fireEvent,
    render,
    screen
} from '@testing-library/react'

import { Goal } from '@/types/goals'

import { GoalDetailHeader } from '@/components/goals/GoalDetailHeader'

vi.mock(
    'next-intl',
    () => ({
        useTranslations: () => (key: string) => key,
        useLocale: () => 'en-US'
    })
)

vi.mock(
    '@/hooks/context/useGoalMilestones',
    () => ({
        useGoalMilestones: () => ({ milestones: [] })
    })
)

vi.mock(
    '@/components/goals/form/AddMilestoneModal',
    () => ({
        AddMilestoneModal: ({ open }: { open: boolean }) => (
            open ? <div data-testid={'add-milestone-modal'}/> : null
        )
    })
)

const goal = {
    id: 'g1',
    title: 'Goal',
    description: 'Desc',
    targetDate: null
} as unknown as Goal

const addLabel = 'goals.milestones.addButton'

const getTile = () => {
    const tile = screen.getAllByRole(
        'button',
        { name: addLabel }
    ).find((button) => button.className.includes('md:hidden'))
    if (!tile) throw new Error('dashed tile not found')
    return tile
}

describe(
    'GoalDetailHeader add-step tile',
    () => {
        it(
            'renders a dashed mobile tile beside the progress card in a row',
            () => {
                render(<GoalDetailHeader goal={goal}/>)

                const tile = getTile()
                expect(tile.className).toContain('border-dashed')
                const row = tile.parentElement as HTMLElement
                expect(row.className).toContain('flex')
                expect(row.className).not.toContain('flex-col')
                expect(row.textContent).toContain('goals.detail.overallProgress')
            }
        )

        it(
            'hides the small add button on mobile',
            () => {
                render(<GoalDetailHeader goal={goal}/>)

                const small = screen.getAllByRole(
                    'button',
                    { name: addLabel }
                ).find((button) => !button.className.includes('md:hidden'))
                expect(small?.className).toContain('hidden')
                expect(small?.className).toContain('md:inline-flex')
            }
        )

        it(
            'opens the add milestone modal from the tile',
            () => {
                render(<GoalDetailHeader goal={goal}/>)
                expect(screen.queryByTestId('add-milestone-modal')).toBeNull()

                fireEvent.click(getTile())

                expect(screen.getByTestId('add-milestone-modal')).toBeTruthy()
            }
        )
    }
)
