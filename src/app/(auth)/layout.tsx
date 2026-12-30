'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { LayoutProps } from '@/types/react'

import { AccessibilityMenu } from '@/components/accessibility/AccessibilityMenu'
import { FooterCredit } from '@/components/shared/footer/FooterCredit'
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher'

import { MAIN_CONTENT_ID } from '@/constants/accessibility'
import { ROUTES } from '@/constants/routes'

import { appSettings } from '@/config/appSettings'

import { globalLocales } from '@/locales/globalLocales'

const AuthLayout = ({ children }: LayoutProps) => {
    const t = useTranslations()

    return (
        <div className={'flex min-h-screen flex-col bg-linear-to-br from-surface-page via-primary-light/30 to-purple-light/20'}>
            <header className={'flex-center-between p-4 md:p-6'}>
                <Link
                    href={ROUTES.HOME}
                    className={'text-xl font-semibold text-primary'}
                >
                    {appSettings.brandName}
                </Link>
                <nav className={'flex items-center gap-4 text-sm'}>
                    <Link
                        href={ROUTES.HELP}
                        className={'text-muted-foreground hover:text-foreground'}
                    >
                        {t(globalLocales.nav.help)}
                    </Link>
                    <Link
                        href={ROUTES.ABOUT}
                        className={'text-muted-foreground hover:text-foreground'}
                    >
                        {t(globalLocales.nav.about)}
                    </Link>
                    <LanguageSwitcher/>
                    <AccessibilityMenu/>
                </nav>
            </header>

            <main
                id={MAIN_CONTENT_ID}
                className={'flex--center flex-1 p-4'}
            >
                {children}
            </main>

            <footer className={'p-4 text-center text-xs text-muted-foreground'}>
                <FooterCredit/>
                <div className={'mt-2 flex--center gap-4'}>
                    <Link
                        href={ROUTES.SUPPORT}
                        className={'hover:text-foreground'}
                    >
                        {t(globalLocales.footer.support)}
                    </Link>
                    <Link
                        href={ROUTES.PRIVACY}
                        className={'hover:text-foreground'}
                    >
                        {t(globalLocales.footer.privacy)}
                    </Link>
                    <Link
                        href={ROUTES.TERMS}
                        className={'hover:text-foreground'}
                    >
                        {t(globalLocales.footer.terms)}
                    </Link>
                </div>
            </footer>
        </div>
    )
}

export default AuthLayout
