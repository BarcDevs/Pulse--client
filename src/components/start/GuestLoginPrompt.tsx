import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { ROUTES } from '@/constants/routes'

import { startLocales } from '@/locales/startLocales'

export const GuestLoginPrompt = () => {
    const t = useTranslations()

    return (
        <p
            className={'text-center text-xs text-muted-foreground'}
            data-testid={'guest-login-prompt'}
        >
            {t.rich(startLocales.loginPrompt, {
                link: (chunks) => (
                    <Link
                        href={ROUTES.LOGIN}
                        className={'font-medium text-primary underline'}
                    >
                        {chunks}
                    </Link>
                )
            })}
        </p>
    )
}
