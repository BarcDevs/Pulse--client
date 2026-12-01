import { useTranslations } from 'next-intl'

import { Moon, TrendingUp } from 'lucide-react'

import { Card } from '@/components/shared/cards/Card'
import {
    CardContent,
    CardHeader,
    CardTitle
} from '@/components/ui/card'

import { chatLocales } from '@/locales/chatLocales'

import { InsightItem } from './InsightItem'

export const RecentInsightsCard = () => {
    const t = useTranslations()

    return (
        <Card variant={'section'}>
            <CardHeader className={'pb-2'}>
                <CardTitle className={'text-sm font-medium text-muted-foreground'}>
                    {t(chatLocales.sidebar.insightsTitle)}
                </CardTitle>
                <p className={'text-xs text-muted-foreground'}>
                    {t(chatLocales.sidebar.insightsTimeframe)}
                </p>
            </CardHeader>
            <CardContent className={'space-y-3'}>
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
            </CardContent>
        </Card>
    )
}
