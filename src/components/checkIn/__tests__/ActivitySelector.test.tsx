import { describe, expect, it, vi } from 'vitest'

import { render, screen } from '@testing-library/react'

import { CheckInActivities } from '../inputs/ActivitySelector'

vi.mock('next-intl', () => ({
    useTranslations: () => Object.assign(
        (key: string) => key,
        { raw: () => ({ swimming: 'Swimming' }) }
    )
}))

describe('CheckInActivities', () => {
    it('shows a top activity only in the top row, never again below', () => {
        render(
            <CheckInActivities
                watch={(() => ['swimming', 'walking']) as never}
                setValueAction={vi.fn() as never}
                suggestedActivities={['swimming', 'walking']}
            />
        )

        expect(screen.getAllByText('Swimming')).toHaveLength(1)
        expect(screen.getAllByText('walking')).toHaveLength(1)
    })
})
