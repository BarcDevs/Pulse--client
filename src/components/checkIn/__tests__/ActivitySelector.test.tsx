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
    it('keeps a picked top activity in its place instead of repeating it below', () => {
        render(
            <CheckInActivities
                watch={(() => ['swimming']) as never}
                setValueAction={vi.fn() as never}
                suggestedActivities={['swimming']}
            />
        )

        expect(screen.getAllByText('Swimming')).toHaveLength(1)
    })
})
