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
    screen
} from '@testing-library/react'

import { GoogleLoginButton } from '@/components/auth/forms/GoogleLoginButton'

import { redirectToGoogleAuth } from '@/lib/auth'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('@/components/shared/ui/Icon', () => ({
    Icon: () => null
}))

vi.mock('@/lib/auth', () => ({
    redirectToGoogleAuth: vi.fn()
}))

const versions = {
    termsVersion: '2026-04-28',
    privacyVersion: '2026-12-09'
}

describe('GoogleLoginButton', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('is disabled and does not redirect until the terms are accepted', () => {
        render(<GoogleLoginButton disabled/>)

        const button = screen.getByRole('button')

        expect(button.hasAttribute('disabled')).toBe(true)
        fireEvent.click(button)
        expect(redirectToGoogleAuth).not.toHaveBeenCalled()
    })

    it('sends both versions to the server when enabled', () => {
        render(<GoogleLoginButton legalVersions={versions}/>)

        fireEvent.click(screen.getByRole('button'))

        expect(redirectToGoogleAuth).toHaveBeenCalledWith(undefined, versions, false)
    })

    it('passes the reminder opt-in on', () => {
        render(<GoogleLoginButton
            legalVersions={versions}
            acceptReminderEmails
        />)

        fireEvent.click(screen.getByRole('button'))

        expect(redirectToGoogleAuth).toHaveBeenCalledWith(undefined, versions, true)
    })
})
