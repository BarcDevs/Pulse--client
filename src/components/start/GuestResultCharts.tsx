import { useTranslations } from 'next-intl'

import type { CheckIn } from '@/types/checkIn'

import { wellnessColors } from '@/lib/wellnessColors'

import { FEATURES } from '@/config/features'
import { checkInFormSchema } from '@/config/schema/checkInForm'

import { checkInLocales } from '@/locales/checkInLocales'
import { startLocales } from '@/locales/startLocales'

import { GuestSampleWeek } from './GuestSampleWeek'

type GuestResultChartsProps = {
    checkIn: CheckIn
}

const { min, max } = checkInFormSchema.moodScore
const GRID_LINES = [max, 5, min]
// Shrinking sizes, so equal scores stay visible on top of each other
const DOT_SIZES = [18, 12, 6]

const getTop = (score: number) => `${(max - score) / (max - min) * 100}%`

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
            <div className={'relative my-5 h-40 md:h-48'}>
                {GRID_LINES.map((line) => (
                    <div
                        key={line}
                        className={'absolute inset-x-0 border-t border-border'}
                        style={{
                            top: getTop(line)
                        }}
                    >
                        <span className={'absolute -top-2.25 start-0 text-[11px] text-muted-foreground'}>
                            {line}
                        </span>
                    </div>
                ))}
                <div className={'absolute inset-y-0 start-6.5 end-0'}>
                    <GuestSampleWeek series={series}/>
                    {series.map(({ key, value, color }, index) => (
                        <i
                            key={key}
                            className={'absolute start-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-card rtl:translate-x-1/2'}
                            style={{
                                top: getTop(value),
                                width: DOT_SIZES[index],
                                height: DOT_SIZES[index],
                                background: color
                            }}
                        />
                    ))}
                </div>
            </div>
            <div className={'flex justify-between text-xs text-muted-foreground'}>
                <span className={'font-semibold text-foreground'}>
                    {t(startLocales.result.today)}
                </span>
                <span>{t(startLocales.result.sampleWeek)}</span>
            </div>
        </section>
    )
}
