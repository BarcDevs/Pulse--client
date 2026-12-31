import { useTranslations } from 'next-intl'

import type { CheckIn } from '@/types/checkIn'

import { getScoreTop } from '@/lib/scoreChart'
import { wellnessColors } from '@/lib/wellnessColors'

import { FEATURES } from '@/config/features'

import { checkInLocales } from '@/locales/checkInLocales'
import { startLocales } from '@/locales/startLocales'

import { GuestSampleWeek } from './GuestSampleWeek'
import { ScoreGrid } from './ScoreGrid'

type GuestResultChartsProps = {
    checkIn: CheckIn
}

// Shrinking sizes, so equal scores stay visible on top of each other
const DOT_SIZES = [18, 12, 6]

export const GuestResultCharts = ({
    checkIn
}: GuestResultChartsProps) => {
    const t = useTranslations()
    const { moodScore, painLevel, energyLevel } = checkIn
    const series = [
        {
            key: 'mood',
            name: t(checkInLocales.mood.label),
            value: moodScore,
            color: wellnessColors.mood.primary
        },
        {
            key: 'pain',
            name: t(checkInLocales.pain.label),
            value: painLevel,
            color: wellnessColors.pain.primary,
            isLowerBetter: true
        },
        ...(FEATURES.wellnessEnergy && energyLevel != null
            ? [{
                key: 'energy',
                name: t(checkInLocales.energy.label),
                value: energyLevel,
                color: wellnessColors.energy.primary
            }]
            : [])
    ]

    return (
        <section
            className={'rounded-2xl bg-card px-4.5 pt-4 pb-3 shadow-sm'}
            data-testid={'guest-result-chart'}
        >
            <ul className={'flex flex-wrap gap-x-5 gap-y-1'}>
                {series.map(({ key, name, value, color }) => (
                    <li
                        key={key}
                        className={'flex items-center gap-2 text-[15px] font-semibold text-foreground'}
                    >
                        <i
                            className={'size-2.5 rounded-full'}
                            style={{
                                background: color
                            }}
                        />
                        {name}
                        <b className={'text-[22px] font-bold'}>{value}</b>
                    </li>
                ))}
            </ul>
            <ScoreGrid className={'my-5 h-40 md:h-48'}>
                <GuestSampleWeek series={series}/>
                {series.map(({ key, value, color }, index) => (
                    <i
                        key={key}
                        className={'absolute start-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-card rtl:translate-x-1/2'}
                        style={{
                            top: `${getScoreTop(value)}%`,
                            width: DOT_SIZES[index],
                            height: DOT_SIZES[index],
                            background: color
                        }}
                    />
                ))}
            </ScoreGrid>
            <div className={'flex justify-between text-xs text-muted-foreground'}>
                <span className={'font-semibold text-foreground'}>
                    {t(startLocales.result.today)}
                </span>
                <span>{t(startLocales.result.sampleWeek)}</span>
            </div>
        </section>
    )
}
