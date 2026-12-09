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

import { UnsubscribeReminders } from '@/components/auth/UnsubscribeReminders'

import { unsubscribeReminders } from '@/api/auth'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('@/api/auth', () => ({
    unsubscribeReminders: vi.fn()
}))

describe('UnsubscribeReminders', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('does nothing until the button is pressed', () => {
        render(<UnsubscribeReminders token={'abc'}/>)

        expect(unsubscribeReminders).not.toHaveBeenCalled()
    })

    it('sends the token when the button is pressed', async () => {
        vi.mocked(unsubscribeReminders).mockResolvedValueOnce(undefined)

        render(<UnsubscribeReminders token={'abc'}/>)
        fireEvent.click(screen.getByTestId('unsubscribe-button'))

        await waitFor(() => expect(
            screen.getByText('auth.unsubscribe.done')
        ).toBeTruthy())
        expect(unsubscribeReminders).toHaveBeenCalledWith('abc')
        expect(screen.queryByTestId('unsubscribe-button')).toBeNull()
    })

    it('shows an error when the link is not valid', async () => {
        vi.mocked(unsubscribeReminders).mockRejectedValueOnce(new Error('x'))

        render(<UnsubscribeReminders token={'abc'}/>)
        fireEvent.click(screen.getByTestId('unsubscribe-button'))

        expect(
            await screen.findByText('auth.unsubscribe.failed')
        ).toBeTruthy()
    })

    it('tells the user the link is missing and offers no button', () => {
        render(<UnsubscribeReminders/>)

        expect(screen.getByText('auth.unsubscribe.missing')).toBeTruthy()
        expect(screen.queryByTestId('unsubscribe-button')).toBeNull()
    })
})
