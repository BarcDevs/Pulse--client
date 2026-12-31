import { describe, expect, it, vi } from 'vitest'

import { render, screen } from '@testing-library/react'

import { NotFoundResources } from '@/components/shared/error/notFound/NotFoundResources'

import { ROUTES } from '@/constants/routes'

import { globalLocales } from '@/locales/globalLocales'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

describe('NotFoundResources', () => {
    it('links the journal entry to the check-in page', () => {
        render(<NotFoundResources/>)

        expect(screen.getByRole('link', {
            name: globalLocales.errors.notFoundPage.dailyJournalLink
        })).toHaveAttribute('href', ROUTES.CHECK_IN_NEW)
    })
})
