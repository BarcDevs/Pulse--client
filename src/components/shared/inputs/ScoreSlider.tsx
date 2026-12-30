import { ClassName } from '@/types/react'

import { Slider } from '@/components/shared/inputs/Slider'

import { cn } from '@/lib/utils'

import { checkInFormSchema } from '@/config/schema/checkInForm'

type ScoreSliderProps = {
    // null until a score is picked, so a default is never taken as an answer
    value: number | null
    color: string
    label: string
    disabled?: boolean
    className?: ClassName
    onChange: (value: number) => void
}

const { min, max } = checkInFormSchema.moodScore
const RESTING_SCORE = 5

export const ScoreSlider = ({
    value,
    color,
    label,
    disabled,
    className,
    onChange
}: ScoreSliderProps) => (
    <Slider
        value={[value ?? RESTING_SCORE]}
        onValueChange={(values) => onChange(values[0])}
        // A tap on the resting thumb changes no value, and still is a choice
        onPointerUp={() => value === null && onChange(RESTING_SCORE)}
        min={min}
        max={max}
        step={1}
        color={value === null ? 'var(--muted-foreground)' : color}
        disabled={disabled}
        aria-label={label}
        className={cn(className)}
    />
)
