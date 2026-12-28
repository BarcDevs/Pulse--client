'use client'

import { useTranslations } from 'next-intl'

import { ChartCard } from '@/components/shared/charts/ChartCard'

import { wellnessColors } from '@/lib/wellnessColors'

import { progressLocales } from '@/locales/progressLocales'

export const EnergyLevelChart = () => {
    const t = useTranslations()

    return (
        <ChartCard
            title={t(progressLocales.charts.energyLevelChart.title)}
            series={[{
                dataKey: 'energy',
                color: wellnessColors.energy.primary,
                fillColor: wellnessColors.energy.fill,
                label: t(progressLocales.charts.energyLevelChart.legendLabel),
                gradientId: 'energyGradient'
            }]}
        />
    )
}
