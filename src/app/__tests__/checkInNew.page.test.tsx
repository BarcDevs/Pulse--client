import { describe, expect, it, vi } from 'vitest'

import { render, screen } from '@testing-library/react'

import CheckInPage from '@/app/(dashboard)/check-in/new/page'

vi.mock('@/components/checkIn/CheckInPageContent', () => ({
    CheckInPageContent: () => <form aria-label={'check-in'}/>
}))

describe('/check-in/new', () => {
    it('shows the check-in page content', () => {
        render(<CheckInPage/>)

        expect(screen.getByRole('form', { name: 'check-in' })).toBeInTheDocument()
    })
})
