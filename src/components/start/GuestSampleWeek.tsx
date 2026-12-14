import { SAMPLE_WEEK_OFFSETS } from '@/constants/guestChart'

import { checkInFormSchema } from '@/config/schema/checkInForm'

type GuestSampleWeekProps = {
    value: number
    isLowerBetter?: boolean
}

const { min, max } = checkInFormSchema.moodScore

const getPoints = (value: number, direction: number) => SAMPLE_WEEK_OFFSETS
    .map((offset, day) => {
        const score = Math.min(max, Math.max(min, value + offset * direction))
        const x = day / (SAMPLE_WEEK_OFFSETS.length - 1) * 100
        const y = (max - score) / (max - min) * 100
        return `${x},${y}`
    })
    .join(' ')

export const GuestSampleWeek = ({
    value,
    isLowerBetter = false
}: GuestSampleWeekProps) => {
    const points = getPoints(value, isLowerBetter ? -1 : 1)

    return (
        <svg
            aria-hidden={true}
            viewBox={'0 0 100 100'}
            preserveAspectRatio={'none'}
            className={'absolute inset-y-0 start-2 end-2 h-full w-[calc(100%-1rem)] overflow-visible text-muted-foreground rtl:-scale-x-100'}
            data-testid={'guest-sample-week'}
        >
            <polygon
                points={`0,100 ${points} 100,100`}
                fill={'currentColor'}
                opacity={0.08}
            />
            <polyline
                points={points}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={2}
                strokeLinejoin={'round'}
                vectorEffect={'non-scaling-stroke'}
                opacity={0.4}
            />
        </svg>
    )
}
