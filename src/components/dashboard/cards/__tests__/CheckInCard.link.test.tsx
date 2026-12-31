import { describe, expect, it, vi } from 'vitest'

import { render, screen } from '@testing-library/react'

import { DashboardCheckInCard } from '@/components/dashboard/cards/CheckInCard'

import { ROUTES } from '@/constants/routes'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

describe('DashboardCheckInCard', () => {
    it('links to the check-in page', () => {
        render(<DashboardCheckInCard/>)

        expect(screen.getByRole('link')).toHaveAttribute('href', ROUTES.CHECK_IN_NEW)
    })
})
