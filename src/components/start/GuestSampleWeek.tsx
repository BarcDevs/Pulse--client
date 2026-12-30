import { SAMPLE_WEEK_OFFSETS } from '@/constants/guestChart'

import { checkInFormSchema } from '@/config/schema/checkInForm'

type GuestSampleWeekProps = {
    series: {
        key: string
        value: number
        color: string
        isLowerBetter?: boolean
    }[]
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

// The dashed week that starts at each of today's scores: a sample, not data
export const GuestSampleWeek = ({
    series
}: GuestSampleWeekProps) => (
    <svg
        aria-hidden={true}
        viewBox={'0 0 100 100'}
        preserveAspectRatio={'none'}
        className={'absolute inset-y-0 start-2 end-2 h-full w-[calc(100%-1rem)] overflow-visible rtl:-scale-x-100'}
        data-testid={'guest-sample-week'}
    >
        {series.map(({ key, value, color, isLowerBetter }) => (
            <polyline
                key={key}
                points={getPoints(value, isLowerBetter ? -1 : 1)}
                fill={'none'}
                stroke={color}
                strokeWidth={2}
                strokeDasharray={'4 4'}
                strokeLinejoin={'round'}
                vectorEffect={'non-scaling-stroke'}
                opacity={0.45}
            />
        ))}
    </svg>
)
