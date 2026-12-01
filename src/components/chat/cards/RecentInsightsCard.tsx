import { useTranslations } from 'next-intl'

import { Moon, TrendingUp } from 'lucide-react'

import { chatLocales } from '@/locales/chatLocales'

import { InsightItem } from './InsightItem'

export const RecentInsightsCard = () => {
    const t = useTranslations()

    return (
        <section>
            <div className={'mb-4'}>
                <h2 className={'text-base font-semibold text-foreground'}>
                    {t(chatLocales.sidebar.insightsTitle)}
                </h2>
                <p className={'text-xs text-muted-foreground'}>
                    {t(chatLocales.sidebar.insightsTimeframe)}
                </p>
            </div>
            <div className={'space-y-3'}>
                <InsightItem
                    icon={TrendingUp}
                    tone={'accent'}
                    label={t(chatLocales.sidebar.emotionalTrendLabel)}
                    title={t(chatLocales.sidebar.emotionalTrendTitle)}
                    description={t(chatLocales.sidebar.emotionalTrendDescription)}
                />
                <InsightItem
                    icon={Moon}
                    tone={'primary'}
                    label={t(chatLocales.sidebar.sleepQualityLabel)}
                    title={t(chatLocales.sidebar.sleepQualityTitle)}
                    description={t(chatLocales.sidebar.sleepQualityDescription)}
                />
            </div>
        </section>
    )
}
