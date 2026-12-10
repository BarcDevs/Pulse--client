import { useTranslations } from 'next-intl'

import { MAIN_CONTENT_ID } from '@/constants/accessibility'

import { accessibilityLocales } from '@/locales/accessibilityLocales'

export const SkipLink = () => {
    const t = useTranslations()

    return (
        <a
            href={`#${MAIN_CONTENT_ID}`}
            className={'sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground'}
        >
            {t(accessibilityLocales.skipToContent)}
        </a>
    )
}
