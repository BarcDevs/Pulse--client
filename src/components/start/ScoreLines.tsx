import type { ClassName } from '@/types/react'

import {
    getDayStart,
    getScoreTop
} from '@/lib/scoreChart'
import { cn } from '@/lib/utils'

type ScoreLinesProps = {
    series: {
        key: string
        color: string
        scores: number[]
    }[]
    isDashed?: boolean
    className?: ClassName
    testId?: string
}

const getPoints = (scores: number[]) => scores
    .map((score, day) => `${getDayStart(day, scores.length)},${getScoreTop(score)}`)
    .join(' ')

// One line per score over the days, mirrored to run with the reading direction
export const ScoreLines = ({
    series,
    isDashed,
    className,
    testId
}: ScoreLinesProps) => (
    <svg
        aria-hidden={true}
        viewBox={'0 0 100 100'}
        preserveAspectRatio={'none'}
        className={cn('absolute inset-y-0 start-2 end-2 h-full w-[calc(100%-1rem)] overflow-visible rtl:-scale-x-100', className)}
        data-testid={testId}
    >
        {series.map(({ key, color, scores }) => (
            <polyline
                key={key}
                points={getPoints(scores)}
                fill={'none'}
                stroke={color}
                strokeWidth={2}
                strokeDasharray={isDashed ? '4 4' : undefined}
                strokeLinejoin={'round'}
                vectorEffect={'non-scaling-stroke'}
                opacity={isDashed ? 0.45 : 1}
            />
        ))}
    </svg>
)
