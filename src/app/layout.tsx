import type {
    Metadata,
    Viewport
} from 'next'
import { Inter, Noto_Sans_Hebrew } from 'next/font/google'
import { headers } from 'next/headers'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'

import type { LayoutProps } from '@/types'

import { AccessibilitySettingsLoader } from '@/components/accessibility/AccessibilitySettingsLoader'
import { SkipLink } from '@/components/accessibility/SkipLink'
import { TermsAcceptanceDialog } from '@/components/auth/TermsAcceptanceDialog'
import { WhatsNewDialog } from '@/components/changelog/WhatsNewDialog'
import { LaunchOpenTracker } from '@/components/launch/LaunchOpenTracker'
import { AppShell } from '@/components/layout/AppShell'
import { ServiceWorkerRegister } from '@/components/pwa/ServiceWorkerRegister'
import { ReferralTracker } from '@/components/referral/ReferralTracker'
import { AppToaster } from '@/components/shared/ui/AppToaster'
import { DirectionProvider } from '@/components/ui/direction'

import { cn } from '@/lib/utils'

import { getAppMetadata } from '@/config/appMetadata'
import { appSettings } from '@/config/appSettings'

import { AuthProvider } from '@/context/AuthProvider'

import { AppThemeProvider } from '@/app/providers/AppThemeProvider'
import { QueryProvider } from '@/app/providers/QueryProvider'

import '@/styles/globals.css'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    adjustFontFallback: false
})

const notoSansHebrew = Noto_Sans_Hebrew({
    subsets: ['hebrew'],
    variable: '--font-noto-sans-hebrew',
    adjustFontFallback: false
})

export const metadata: Metadata = getAppMetadata()

export const viewport: Viewport = {
    themeColor: appSettings.themeColor
}

const RootLayout = async ({
    children
}: Readonly<LayoutProps>) => {
    const locale = await getLocale()
    const messages = await getMessages()
    const dir = locale === 'he-IL' ? 'rtl' : 'ltr'
    // Set per request by the proxy; the theme script is blocked without it
    const nonce = (await headers()).get('x-nonce') ?? undefined

    return (
        <html
            lang={locale}
            dir={dir}
            // next-themes sets the theme class before React hydrates
            suppressHydrationWarning
            className={cn(
                inter.variable,
                notoSansHebrew.variable
            )}
        >
        <body className={'font-sans antialiased bg-surface-page'}>
        <AppThemeProvider nonce={nonce}>
            <DirectionProvider
                dir={dir}
                direction={dir}
            >
                <NextIntlClientProvider
                    locale={locale}
                    messages={messages}
                >
                    <SkipLink/>
                    <QueryProvider>
                        <AuthProvider>
                            <TermsAcceptanceDialog/>
                            <WhatsNewDialog/>
                            <AppShell>
                                {children}
                            </AppShell>
                        </AuthProvider>
                    </QueryProvider>
                    <AccessibilitySettingsLoader/>
                </NextIntlClientProvider>
            </DirectionProvider>
            <AppToaster/>
        </AppThemeProvider>
        <ServiceWorkerRegister/>
        <LaunchOpenTracker/>
        <ReferralTracker/>
        </body>
        </html>
    )
}

export default RootLayout
