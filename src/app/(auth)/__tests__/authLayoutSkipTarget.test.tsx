import {
    afterEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    cleanup,
    render,
    screen
} from '@testing-library/react'

import { MAIN_CONTENT_ID } from '@/constants/accessibility'

import AuthLayout from '@/app/(auth)/layout'

vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }))
vi.mock('@/components/accessibility/AccessibilityMenu', () => ({ AccessibilityMenu: () => null }))
vi.mock('@/components/shared/footer/FooterCredit', () => ({ FooterCredit: () => null }))
vi.mock('@/components/shared/LanguageSwitcher', () => ({ LanguageSwitcher: () => null }))

afterEach(cleanup)

describe('AuthLayout', () => {
    it('gives the skip link a target on the main content', () => {
        render(
            <AuthLayout>
                <span/>
            </AuthLayout>
        )

        expect(screen.getByRole('main').id).toBe(MAIN_CONTENT_ID)
    })
})
