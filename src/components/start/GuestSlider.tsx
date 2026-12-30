import { Slider } from '@/components/shared/inputs/Slider'

import { checkInFormSchema } from '@/config/schema/checkInForm'

type GuestSliderProps = {
    label: string
    minLabel: string
    maxLabel: string
    // null until the guest picks a score, so a default is never taken as their answer
    value: number | null
    color: string
    disabled: boolean
    onChange: (value: number) => void
}

const { min, max } = checkInFormSchema.moodScore
const RESTING_SCORE = 5

export const GuestSlider = ({
    label,
    minLabel,
    maxLabel,
    value,
    color,
    disabled,
    onChange
}: GuestSliderProps) => (
    <div className={'space-y-1'}>
        <div className={'flex items-baseline justify-between'}>
            <span className={'text-base font-semibold text-foreground'}>
                {label}
            </span>
            <output className={'flex items-baseline gap-0.5 text-2xl font-bold text-foreground'}>
                {value ?? '?'}
                <small className={'text-sm font-normal text-muted-foreground'}>
                    {`/${max}`}
                </small>
            </output>
        </div>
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
            className={'py-3'}
        />
        <div className={'flex justify-between text-xs text-muted-foreground'}>
            <span>{minLabel}</span>
            <span>{maxLabel}</span>
        </div>
    </div>
)
