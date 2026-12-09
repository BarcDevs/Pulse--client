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

    it('sends the terms version to the server when enabled', () => {
        render(<GoogleLoginButton termsVersion={'v1'}/>)

        fireEvent.click(screen.getByRole('button'))

        expect(redirectToGoogleAuth).toHaveBeenCalledWith(undefined, 'v1')
    })
})
