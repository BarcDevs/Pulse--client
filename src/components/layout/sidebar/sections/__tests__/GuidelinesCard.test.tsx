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

import { GuidelinesCard } from '@/components/layout/sidebar/sections/GuidelinesCard'

describe('GuidelinesCard', () => {
    it('links to the community rules in the terms', () => {
        render(<GuidelinesCard/>)

        expect(screen.getByRole('link', { name: 'community.guidelines.readGuidelines' }))
            .toHaveAttribute('href', '/terms#community')
    })
})
