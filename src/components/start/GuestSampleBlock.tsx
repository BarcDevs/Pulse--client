import { useTranslations } from 'next-intl'

import { wellnessColors } from '@/lib/wellnessColors'

import {
    SAMPLE_BLOCK_PAIN,
    SAMPLE_BLOCK_WALK_DAYS
} from '@/constants/guestChart'

import { checkInLocales } from '@/locales/checkInLocales'
import { startLocales } from '@/locales/startLocales'

const toPoint = (value: number, day: number) => `${day / (SAMPLE_BLOCK_PAIN.length - 1) * 100},${10 - value}`

// A demo week that shows what the check-in leads to, never user data
export const GuestSampleBlock = () => {
    const t = useTranslations()
    const color = wellnessColors.pain.primary

    return (
        <aside
            className={'rounded-2xl border border-dashed border-border bg-card px-4 py-2.5'}
            data-testid={'guest-sample-block'}
        >
            <div className={'flex items-center justify-between gap-2 text-xs'}>
                <span className={'rounded-full bg-muted px-2 py-0.5 font-semibold text-foreground'}>
                    {t(startLocales.sample.label)}
                </span>
                <span className={'flex items-center gap-1 text-muted-foreground'}>
                    <i
                        className={'size-2 rounded-full'}
                        style={{
                            background: color
                        }}
                    />
                    {t(checkInLocales.pain.label)}
                </span>
            </div>
            <svg
                aria-hidden
                viewBox={'0 0 100 10'}
                preserveAspectRatio={'none'}
                className={'my-2 h-10 w-full overflow-visible'}
            >
                <polyline
                    points={SAMPLE_BLOCK_PAIN.map(toPoint).join(' ')}
                    fill={'none'}
                    stroke={color}
                    strokeWidth={2}
                    strokeLinecap={'round'}
                    strokeLinejoin={'round'}
                    vectorEffect={'non-scaling-stroke'}
                />
                {SAMPLE_BLOCK_WALK_DAYS.map(day => (
                    // A zero-length line stays a round dot when the chart is stretched
                    <path
                        key={day}
                        d={`M${toPoint(SAMPLE_BLOCK_PAIN[day], day)}h0`}
                        stroke={color}
                        strokeWidth={8}
                        strokeLinecap={'round'}
                        vectorEffect={'non-scaling-stroke'}
                        data-testid={'guest-sample-walk-day'}
                    />
                ))}
            </svg>
            <p className={'text-sm font-medium text-foreground'}>
                {t(startLocales.sample.insight)}
            </p>
        </aside>
    )
}
