import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'

import { AccessibilitySettingsLoader } from '@/components/accessibility/AccessibilitySettingsLoader'
import { LandingNav } from '@/components/landing/navbar/LandingNav'
import { AppShell } from '@/components/layout/AppShell'
import { GuestHeader } from '@/components/start/GuestHeader'

import { applyAccessibilitySettings } from '@/lib/accessibility/applyAccessibilitySettings'

import { ROUTES } from '@/constants/routes'

import AuthLayout from '@/app/(auth)/layout'
import { accessibilityLocales } from '@/locales/accessibilityLocales'

const route = vi.hoisted(() => ({ pathname: '/privacy' }))

vi.mock('next/navigation', () => ({
    usePathname: () => route.pathname
}))
vi.mock('next/image', () => ({
    default: ({ src }: { src: string }) => <img src={src} alt={''} />
}))
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))
vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: null })
}))
vi.mock('@/components/shared/LanguageSwitcher', () => ({
    LanguageSwitcher: () => null
}))
vi.mock('@/components/shared/brand/Logo', () => ({
    Logo: () => null
}))
vi.mock('@/components/shared/footer/Footer', () => ({
    Footer: () => null
}))
vi.mock('@/components/shared/footer/FooterCredit', () => ({
    FooterCredit: () => null
}))
vi.mock('@/components/landing/navbar/LandingMobileNav', () => ({
    LandingMobileNav: () => null
}))
vi.mock('@/components/landing/navbar/NavLinks', () => ({
    NavLinks: () => null
}))
vi.mock('@/components/landing/navbar/NavAuthLinks', () => ({
    NavAuthLinks: () => null
}))
vi.mock('@/lib/accessibility/applyAccessibilitySettings', () => ({
    applyAccessibilitySettings: vi.fn()
}))

const getTrigger = () =>
    screen.getByRole('button', { name: accessibilityLocales.menu.open })

// A floating button covered page content, so every header holds it instead
const expectInHeader = () => {
    const trigger = getTrigger()

    expect(trigger.closest('header')).not.toBeNull()
    expect(trigger).toHaveClass('size-11')
    expect(trigger).not.toHaveClass('fixed')
}

describe('accessibility button placement', () => {
    beforeEach(() => {
        route.pathname = ROUTES.PRIVACY
    })

    it('is in the landing header', () => {
        render(<LandingNav/>)

        expectInHeader()
    })

    it('is in the guest header', () => {
        render(<GuestHeader/>)

        expectInHeader()
    })

    it('is in the auth header', () => {
        render(<AuthLayout>content</AuthLayout>)

        expectInHeader()
    })

    it('has a header on pages that bring none', () => {
        render(<AppShell>content</AppShell>)

        expectInHeader()
    })

    it('is not doubled on unsubscribe, which has the auth header', () => {
        route.pathname = ROUTES.UNSUBSCRIBE
        render(<AppShell>content</AppShell>)

        expect(screen.queryByRole('button', { name: accessibilityLocales.menu.open }))
            .not.toBeInTheDocument()
    })

    it('applies saved settings without the menu being shown', () => {
        render(<AccessibilitySettingsLoader/>)

        expect(applyAccessibilitySettings).toHaveBeenCalled()
    })
})
