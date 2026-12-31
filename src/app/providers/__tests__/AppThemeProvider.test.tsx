import { useTheme } from 'next-themes'

import {
    afterEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, waitFor } from '@testing-library/react'

import { THEME_STORAGE_KEY } from '@/constants/theme'

import { readSource } from '@/__tests__/helpers/contrast'
import { AppThemeProvider } from '@/app/providers/AppThemeProvider'

const features = vi.hoisted(() => ({ darkMode: false }))

vi.mock('@/config/features', () => ({ FEATURES: features }))

const ChosenTheme = () => (
    <span>
        {useTheme().theme}
    </span>
)

const stubDevice = (prefersDark: boolean) =>
    vi.stubGlobal('matchMedia', (media: string) => ({
        media,
        matches: prefersDark,
        addListener: vi.fn(),
        removeListener: vi.fn()
    }))

const renderProvider = () => render(
    <AppThemeProvider nonce={'abc123'}>
        <ChosenTheme/>
    </AppThemeProvider>
)

describe('AppThemeProvider', () => {
    afterEach(() => {
        features.darkMode = false
        localStorage.clear()
        document.documentElement.className = ''
        vi.unstubAllGlobals()
    })

    it('stays light on a dark device with a saved dark choice while dark mode is off', async () => {
        stubDevice(true)
        localStorage.setItem(THEME_STORAGE_KEY, 'dark')

        renderProvider()

        await waitFor(() => expect(document.documentElement.classList).toContain('light'))
        expect(document.documentElement.classList).not.toContain('dark')
    })

    it('follows a dark device by default once dark mode is on', async () => {
        features.darkMode = true
        stubDevice(true)

        const { getByText } = renderProvider()

        await waitFor(() => expect(document.documentElement.classList).toContain('dark'))
        expect(getByText('system')).toBeTruthy()
    })

    it('is given the request nonce by the root layout', () => {
        const layout = readSource('src/app/layout.tsx')

        expect(layout).toContain('x-nonce')
        expect(layout).toContain('<AppThemeProvider nonce={nonce}>')
        expect(layout).toContain('suppressHydrationWarning')
    })
})
