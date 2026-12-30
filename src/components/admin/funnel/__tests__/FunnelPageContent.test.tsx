import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    render,
    screen
} from '@testing-library/react'

import { FunnelPageContent } from '@/components/admin/funnel/FunnelPageContent'

const auth = vi.hoisted(() => ({
    user: null as { role?: string, isGuest?: boolean } | null,
    isLoading: false
}))

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('@/context/AuthContext', () => ({
    useAuth: () => auth
}))

vi.mock('@/hooks/queries/useReferralFunnel', () => ({
    useReferralFunnel: () => ({ isLoading: false })
}))

vi.mock('@/hooks/queries/useStartFunnel', () => ({
    useStartFunnel: () => ({})
}))

const loginLink = () => screen.queryByRole('link', {
    name: 'global.landing.buttons.login'
})

describe('FunnelPageContent sign-in link', () => {
    beforeEach(() => {
        auth.user = null
        auth.isLoading = false
    })

    it.each([
        ['nobody is signed in', null],
        ['a guest is signed in', { isGuest: true }]
    ])('links to sign-in and back when %s', (_name, user) => {
        auth.user = user

        render(<FunnelPageContent/>)

        expect(loginLink()).toHaveAttribute(
            'href',
            '/login?redirect=%2Fadmin%2Ffunnel'
        )
    })

    it.each([
        ['a signed-in user who is not an admin', { role: 'USER' }],
        ['an admin', { role: 'ADMIN' }]
    ])('shows no link to %s', (_name, user) => {
        auth.user = user

        render(<FunnelPageContent/>)

        expect(loginLink()).not.toBeInTheDocument()
    })

    it('shows no link while the session is still loading', () => {
        auth.isLoading = true

        render(<FunnelPageContent/>)

        expect(loginLink()).not.toBeInTheDocument()
    })
})
