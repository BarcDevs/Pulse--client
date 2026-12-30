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

    it('redirects without asking for any consent first', () => {
        render(<GoogleLoginButton/>)

        fireEvent.click(screen.getByRole('button'))

        expect(redirectToGoogleAuth).toHaveBeenCalledWith(undefined)
    })
})
