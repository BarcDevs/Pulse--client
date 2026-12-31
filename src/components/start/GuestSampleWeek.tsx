import {
    SCORE_MAX,
    SCORE_MIN
} from '@/lib/scoreChart'

import { SAMPLE_WEEK_OFFSETS } from '@/constants/guestChart'

import { ScoreLines } from './ScoreLines'

type GuestSampleWeekProps = {
    series: {
        key: string
        value: number
        color: string
        isLowerBetter?: boolean
    }[]
}

const getScores = (value: number, direction: number) => SAMPLE_WEEK_OFFSETS
    .map(offset => Math.min(SCORE_MAX, Math.max(SCORE_MIN, value + offset * direction)))

// The dashed week that starts at each of today's scores: a sample, not data
export const GuestSampleWeek = ({
    series
}: GuestSampleWeekProps) => (
    <ScoreLines
        series={series.map(({
            key,
            value,
            color,
            isLowerBetter
        }) => ({
            key,
            color,
            scores: getScores(value, isLowerBetter ? -1 : 1)
        }))}
        isDashed={true}
        testId={'guest-sample-week'}
    />
)
