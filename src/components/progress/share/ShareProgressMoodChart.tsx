'use client'

import { useTranslations } from 'next-intl'

import {
    Area,
    AreaChart,
    Line,
    ResponsiveContainer,
    XAxis,
    YAxis
} from 'recharts'

import type { TrendPoint } from '@/types/checkIn'

import { progressLocales } from '@/locales/progressLocales'

type ShareProgressMoodChartProps = {
    moodTrend?: TrendPoint[]
}

export const ShareProgressMoodChart = ({
    moodTrend
}: ShareProgressMoodChartProps) => {
    const t = useTranslations()

    if (!moodTrend || moodTrend.length === 0) {
        return (
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    color: 'var(--share-chart-tick)',
                    fontSize: '0.875em'
                }}
            >
                {t(progressLocales.share.noMoodData)}
            </div>
        )
    }

    return (
        <ResponsiveContainer
            width={'100%'}
            height={'100%'}
        >
            <AreaChart data={moodTrend}>
                <defs>
                    <linearGradient
                        id={'moodGradient'}
                        x1={'0'}
                        y1={'0'}
                        x2={'0'}
                        y2={'1'}
                    >
                        <stop
                            offset={'5%'}
                            stopColor={'var(--share-chart-mood-fill)'}
                            stopOpacity={0.9}
                        />
                        <stop
                            offset={'95%'}
                            stopColor={'var(--share-chart-mood-fill)'}
                            stopOpacity={0}
                        />
                    </linearGradient>
                </defs>
                <XAxis
                    dataKey={'date'}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                        fill: 'var(--share-chart-tick)',
                        fontSize: 12
                    }}
                />
                <YAxis
                    domain={[0, 10]}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                        fill: 'var(--share-chart-tick)',
                        fontSize: 12
                    }}
                    width={30}
                />
                <Area
                    type={'monotone'}
                    dataKey={'actual'}
                    stroke={'var(--share-chart-mood)'}
                    strokeWidth={2}
                    fill={'url(#moodGradient)'}
                />
                {moodTrend.some(
                    p => p.target !== undefined
                ) && (
                    <Line
                        type={'monotone'}
                        dataKey={'target'}
                        stroke={'var(--share-chart-target)'}
                        strokeDasharray={'5 5'}
                        strokeWidth={1}
                        dot={false}
                    />
                )}
            </AreaChart>
        </ResponsiveContainer>
    )
}
