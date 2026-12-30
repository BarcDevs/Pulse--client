import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    render,
    screen
} from '@testing-library/react'

import CheckInPage from '@/app/(dashboard)/check-in/page'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('@/context/CheckInContext', () => ({
    useCheckIn: () => ({ isSubmitted: false })
}))

vi.mock('@/hooks/queries/useLatestCheckIn', () => ({
    useLatestCheckIn: () => ({
        latestCheckIn: { id: 'today-check-in' },
        isLoading: false,
        isFetchedAfterMount: true
    })
}))

vi.mock('@/hooks/queries/useCheckInStats', () => ({
    useCheckInStats: () => ({ data: null })
}))

vi.mock('@/components/checkIn/forms/CheckInForm', () => ({
    CheckInForm: ({ latestCheckIn }: { latestCheckIn?: { id: string } }) =>
        <form data-testid={'check-in-form'}>{latestCheckIn?.id}</form>
}))

describe('/check-in', () => {
    it('gives the form what was already saved today', () => {
        render(<CheckInPage/>)

        expect(screen.getByTestId('check-in-form')).toHaveTextContent('today-check-in')
    })
})
