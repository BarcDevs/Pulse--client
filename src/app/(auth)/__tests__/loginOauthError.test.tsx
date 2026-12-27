import { describe, expect, it, vi } from 'vitest'

import { render, screen } from '@testing-library/react'

import LoginPage from '@/app/(auth)/login/page'

let search = ''

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('next/navigation', () => ({
    useRouter: () => ({ replace: vi.fn() }),
    useSearchParams: () => new URLSearchParams(search)
}))

vi.mock('@/hooks/queries/useGetMe', () => ({
    useGetMe: () => ({ user: undefined })
}))

vi.mock('@/hooks/useAuthHandlers', () => ({
    useAuthHandlers: () => ({ handleLogin: vi.fn() })
}))

vi.mock('@/components/auth/AuthCard', () => ({
    AuthCard: ({ children }: { children: unknown }) => children
}))

vi.mock('@/components/form/AuthForm', () => ({
    AuthForm: ({ error }: { error: string }) => <p>{error}</p>
}))

vi.mock('@/components/auth/forms/GoogleLoginButton', () => ({
    GoogleLoginButton: () => null
}))

vi.mock('@/components/auth/sections/LoginSecurityFooter', () => ({
    LoginSecurityFooter: () => null
}))

describe('Login page after a failed Google sign-in', () => {
    it.each([
        ['account_exists', 'auth.login.googleAccountExists'],
        ['failed', 'auth.login.googleFailed']
    ])('explains %s', (reason, message) => {
        search = `oauthError=${reason}`
        render(<LoginPage/>)

        expect(screen.getByText(message)).toBeTruthy()
    })
})
