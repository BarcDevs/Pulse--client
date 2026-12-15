import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

import { StepItem } from '@/components/landing/sections/howItWorks/StepItem'

describe('StepItem', () => {
    // The section title is an h2, so a step title must be an h3 to keep the
    // heading order (an h4 here failed Lighthouse's heading-order audit)
    it('renders the step title as an h3', () => {
        render(
            <StepItem
                stepNumber={1}
                titleKey={'step.title'}
                descKey={'step.desc'}
            />
        )

        expect(screen.getByRole('heading', { level: 3, name: 'step.title' })).toBeTruthy()
    })
})
