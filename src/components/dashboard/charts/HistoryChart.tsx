'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { MoodPainSeriesPoint } from '@/types/checkIn'

import { Card } from '@/components/shared/cards/Card'
import { TrendChart } from '@/components/shared/charts/TrendChart'
import {
    CardContent,
    CardHeader,
    CardTitle
} from '@/components/ui/card'
import {
    Tabs,
    TabsList,
    TabsTrigger
} from '@/components/ui/tabs'

import { useCheckInChartData } from '@/hooks/queries/useCheckInChartData'

import { wellnessColors } from '@/lib/wellnessColors'

import { FEATURES } from '@/config/features'

import { dashboardLocales } from '@/locales/dashboardLocales'
import { progressLocales } from '@/locales/progressLocales'

import { HistoryChartSkeleton } from './HistoryChartSkeleton'

export const DashboardHistoryChart = () => {
    const t = useTranslations()
    const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly')
    const {
        chartData,
        isLoading,
        isError,
        previousPoint
    } = useCheckInChartData(period)

    const series = [
        {
            dataKey: 'mood',
            color: wellnessColors.mood.primary,
            fillColor: wellnessColors.mood.fill,
            label: t(dashboardLocales.stats.labels.mood),
            gradientId: 'dashMoodGradient'
        },
        {
            dataKey: 'pain',
            color: wellnessColors.pain.primary,
            fillColor: wellnessColors.pain.fill,
            label: t(dashboardLocales.stats.labels.pain),
            gradientId: 'dashPainGradient'
        },
        ...(FEATURES.wellnessEnergy
            ? [{
                dataKey: 'energy',
                color: wellnessColors.energy.primary,
                fillColor: wellnessColors.energy.fill,
                label: t(dashboardLocales.stats.labels.energy),
                gradientId: 'dashEnergyGradient'
            }]
            : [])
    ]

    const seriesPrevious = previousPoint
        ? Object.fromEntries(series.map(s => [
            s.dataKey,
            previousPoint[s.dataKey as keyof MoodPainSeriesPoint] as number | null
        ]))
        : undefined

    return (
        <Card className={'h-full'}>
            <CardHeader className={'flex flex-row items-center justify-between'}>
                <CardTitle className={'text-lg font-semibold'}>
                    {t(dashboardLocales.historyChart.title)}
                </CardTitle>
                <Tabs
                    value={period}
                    onValueChange={(value) => setPeriod(value as 'weekly' | 'monthly')}
                    className={'w-auto'}
                >
                    <TabsList className={'h-8 bg-muted'}>
                        <TabsTrigger
                            value={'weekly'}
                            className={'h-6 px-3 text-xs cursor-pointer'}
                        >
                            {t(dashboardLocales.historyChart.week)}
                        </TabsTrigger>
                        <TabsTrigger
                            value={'monthly'}
                            className={'h-6 px-3 text-xs cursor-pointer'}
                        >
                            {t(dashboardLocales.historyChart.month)}
                        </TabsTrigger>
                    </TabsList>
                </Tabs>
            </CardHeader>
            <CardContent>
                {isLoading && <HistoryChartSkeleton/>}
                {isError && (
                    <div className={'h-60 flex items-center justify-center text-muted-foreground'}>
                        {t(progressLocales.charts.status.loadError)}
                    </div>
                )}
                {!isLoading && !isError && (
                    <TrendChart
                        data={chartData}
                        series={series}
                        seriesPrevious={seriesPrevious}
                        noDataLabel={t(progressLocales.charts.status.noCheckInTooltip)}
                        plotClassName={'h-56'}
                    />
                )}
            </CardContent>
        </Card>
    )
}
