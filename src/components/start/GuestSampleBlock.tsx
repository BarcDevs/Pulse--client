import { useTranslations } from 'next-intl'

import { startLocales } from '@/locales/startLocales'

import { GuestSampleDays } from './GuestSampleDays'
import { GuestSampleDots } from './GuestSampleDots'
import { ScoreGrid } from './ScoreGrid'
import { ScoreLines } from './ScoreLines'
import { useSampleSeries } from './useSampleSeries'

// A demo week that shows what the check-in leads to, never user data
export const GuestSampleBlock = () => {
    const t = useTranslations()
    const series = useSampleSeries()

    return (
        <aside
            className={'rounded-2xl border border-dashed border-border bg-card px-4 py-2'}
            data-testid={'guest-sample-block'}
        >
            <div className={'flex items-center justify-between gap-2 text-xs'}>
                <span className={'rounded-full bg-muted px-2 py-0.5 font-semibold text-foreground'}>
                    {t(startLocales.sample.label)}
                </span>
                <ul className={'flex gap-3 text-muted-foreground'}>
                    {series.map(({ key, name, color }) => (
                        <li
                            key={key}
                            className={'flex items-center gap-1'}
                        >
                            <i
                                className={'size-2 rounded-full'}
                                style={{
                                    background: color
                                }}
                            />
                            {name}
                        </li>
                    ))}
                </ul>
            </div>
            <ScoreGrid className={'mt-2 mb-1 h-13'}>
                <ScoreLines series={series}/>
                <div className={'absolute inset-y-0 start-2 end-2'}>
                    {series.map(({ key, color, scores }) => (
                        <GuestSampleDots
                            key={key}
                            seriesKey={key}
                            color={color}
                            scores={scores}
                        />
                    ))}
                </div>
            </ScoreGrid>
            <GuestSampleDays/>
            <p className={'mt-1 text-[13px] leading-snug font-medium text-foreground'}>
                {t(startLocales.sample.insight)}
            </p>
        </aside>
    )
}
