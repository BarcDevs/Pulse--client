import { describe, expect, it, vi } from 'vitest'

import { render, screen } from '@testing-library/react'

import CheckInPage from '@/app/(dashboard)/check-in/page'
import { checkInLocales } from '@/locales/checkInLocales'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))
vi.mock('@/context/CheckInContext', () => ({
    useCheckIn: () => ({ isSubmitted: false })
}))
vi.mock('@/components/checkIn/forms/TodayCheckInForm', () => ({
    TodayCheckInForm: () => <form aria-label={'check-in'}/>
}))
vi.mock('@/components/checkIn/sections/Quote', () => ({
    CheckInQuote: () => <blockquote>quote</blockquote>
}))

describe('check-in page', () => {
    // On a phone the app header already carries the title, so the page copy
    // and the quote pushed the first slider under the fold
    it('shows no quote and hides the repeated title on mobile', () => {
        render(<CheckInPage/>)

        const heading = screen.getByRole('heading', { name: checkInLocales.pageTitle })

        expect(heading.parentElement).toHaveClass('hidden', 'md:block')
        expect(screen.queryByText('quote')).not.toBeInTheDocument()
    })
})
