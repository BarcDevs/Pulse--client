import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    fireEvent,
    render,
    screen,
    waitFor
} from '@testing-library/react'

const recordReferralEvent = vi.fn()
const handleCheckInSubmit = vi.fn()

vi.mock('@/api/referral', () => ({
    recordReferralEvent: (type: string) => recordReferralEvent(type)
}))

vi.mock('@/handlers/actions/checkIn', () => ({
    handleCheckInSubmit: () => handleCheckInSubmit()
}))

vi.mock('next-intl', () => ({
    useTranslations: () => Object.assign(
        (key: string) => key,
        { rich: (key: string) => key, raw: () => ({}) }
    )
}))

vi.mock('@tanstack/react-query', () => ({
    useQueryClient: () => ({ invalidateQueries: vi.fn() })
}))

vi.mock('@/components/auth/LegalNotice', () => ({
    LegalNotice: () => null
}))

vi.mock('@/components/start/GuestLoginPrompt', () => ({
    GuestLoginPrompt: () => null
}))

vi.mock('@/components/start/GuestSlider', () => ({
    GuestSlider: ({ label, onChange }: {
        label: string
        onChange: (value: number) => void
    }) => (
        <button
            type={'button'}
            onClick={() => onChange(7)}
        >
            {label}
        </button>
    )
}))

const renderForm = async () => {
    const { GuestCheckInForm } = await import('@/components/start/GuestCheckInForm')
    render(<GuestCheckInForm onLimitReachedAction={vi.fn()}/>)
}

const sentTypes = () => recordReferralEvent.mock.calls.map(([type]) => type)

const submit = () => {
    fireEvent.click(screen.getByText('checkIn.mood.label'))
    fireEvent.click(screen.getByText('checkIn.pain.label'))
    fireEvent.click(screen.getByTestId('guest-check-in-submit'))
}

// Each test imports the form afresh, which is slow on a loaded machine
describe('GuestCheckInForm funnel events', { timeout: 20_000 }, () => {
    beforeEach(() => {
        vi.clearAllMocks()
        // The hook remembers what it sent for the whole tab session
        vi.resetModules()
        recordReferralEvent.mockResolvedValue(undefined)
        handleCheckInSubmit.mockResolvedValue(undefined)
    })

    it('reports that the form was shown', async () => {
        await renderForm()

        expect(sentTypes()).toEqual(['formShown'])
    })

    it('reports the first slider move only once', async () => {
        await renderForm()

        fireEvent.click(screen.getByText('checkIn.mood.label'))
        fireEvent.click(screen.getByText('checkIn.pain.label'))

        expect(sentTypes()).toEqual(['formShown', 'sliderMoved'])
    })

    it('reports the submit press', async () => {
        await renderForm()

        submit()

        await waitFor(() => expect(sentTypes()).toContain('submitted'))
        expect(sentTypes()).not.toContain('submitFailed')
    })

    it('reports a failed submit', async () => {
        handleCheckInSubmit.mockRejectedValue(new Error('offline'))
        await renderForm()

        submit()

        await waitFor(() => expect(sentTypes()).toContain('submitFailed'))
        expect(sentTypes()).toContain('submitted')
    })
})
