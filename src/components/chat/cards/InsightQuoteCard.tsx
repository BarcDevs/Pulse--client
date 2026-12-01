import { useTranslations } from 'next-intl'

import { appSettings } from '@/config/appSettings'

import { chatLocales } from '@/locales/chatLocales'

export const InsightQuoteCard = () => {
    const t = useTranslations()

    return (
        <div className={'border-t border-border py-4'}>
            <p className={'mb-1.5 text-xs italic leading-relaxed text-primary'}>
                {t(chatLocales.sidebar.quote)}
            </p>
            <p className={'text-xs text-muted-foreground'}>
                {`- ${t(
                    chatLocales.sidebar.quoteAuthor,
                    { brandName: appSettings.brandName }
                )}`}
            </p>
        </div>
    )
}
