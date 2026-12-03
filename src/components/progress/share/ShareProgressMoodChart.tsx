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

import { wellnessColors } from '@/lib/wellnessColors'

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
                    color: '#64748b',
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
                            stopColor={wellnessColors.mood.fill}
                            stopOpacity={0.9}
                        />
                        <stop
                            offset={'95%'}
                            stopColor={wellnessColors.mood.fill}
                            stopOpacity={0}
                        />
                    </linearGradient>
                </defs>
                <XAxis
                    dataKey={'date'}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                        fill: '#64748b',
                        fontSize: 12
                    }}
                />
                <YAxis
                    domain={[0, 10]}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                        fill: '#64748b',
                        fontSize: 12
                    }}
                    width={30}
                />
                <Area
                    type={'monotone'}
                    dataKey={'actual'}
                    stroke={wellnessColors.mood.primary}
                    strokeWidth={2}
                    fill={'url(#moodGradient)'}
                />
                {moodTrend.some(
                    p => p.target !== undefined
                ) && (
                    <Line
                        type={'monotone'}
                        dataKey={'target'}
                        stroke={'#006b5b'}
                        strokeDasharray={'5 5'}
                        strokeWidth={1}
                        dot={false}
                    />
                )}
            </AreaChart>
        </ResponsiveContainer>
    )
}
