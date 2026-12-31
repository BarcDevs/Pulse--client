'use client'

import { ThemeProvider } from 'next-themes'

import type { LayoutProps } from '@/types'

import { THEME_STORAGE_KEY } from '@/constants/theme'

import { FEATURES } from '@/config/features'

type AppThemeProviderProps = LayoutProps & {
    nonce?: string
}

export const AppThemeProvider = ({
    nonce,
    children
}: AppThemeProviderProps) => (
    <ThemeProvider
        attribute={'class'}
        defaultTheme={'system'}
        enableSystem
        storageKey={THEME_STORAGE_KEY}
        forcedTheme={FEATURES.darkMode
            ? undefined
            : 'light'}
        disableTransitionOnChange
        nonce={nonce}
    >
        {children}
    </ThemeProvider>
)
