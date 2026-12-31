import {
    getDayStart,
    getScoreTop
} from '@/lib/scoreChart'

import { SAMPLE_BLOCK_WALK_DAYS } from '@/constants/guestChart'

type GuestSampleDotsProps = {
    seriesKey: string
    color: string
    scores: number[]
}

// The points of one demo line, larger on the pain of a walk day
export const GuestSampleDots = ({
    seriesKey,
    color,
    scores
}: GuestSampleDotsProps) => scores.map((score, day) => {
    const isWalkDay = seriesKey === 'pain' && SAMPLE_BLOCK_WALK_DAYS.includes(day)

    return (
        <i
            key={day}
            className={'absolute -translate-x-1/2 -translate-y-1/2 rounded-full rtl:translate-x-1/2'}
            style={{
                insetInlineStart: `${getDayStart(day, scores.length)}%`,
                top: `${getScoreTop(score)}%`,
                width: isWalkDay ? 9 : 5,
                height: isWalkDay ? 9 : 5,
                background: color
            }}
            data-testid={isWalkDay ? 'guest-sample-walk-day' : undefined}
        />
    )
})
