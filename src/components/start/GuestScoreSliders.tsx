import { useTranslations } from 'next-intl'

import { wellnessColors } from '@/lib/wellnessColors'

import { FEATURES } from '@/config/features'

import { checkInLocales } from '@/locales/checkInLocales'

import { GuestSlider } from './GuestSlider'

export type ScoreField = 'moodScore' | 'painLevel' | 'energyLevel'

type GuestScoreSlidersProps = {
    fields: ScoreField[]
    scores: Record<ScoreField, number | null>
    disabled: boolean
    onChange: (field: ScoreField, value: number) => void
}

export const GuestScoreSliders = ({
    fields,
    scores,
    disabled,
    onChange
}: GuestScoreSlidersProps) => {
    const t = useTranslations()
    const sliders: {
        field: ScoreField
        locale: typeof checkInLocales['mood' | 'pain' | 'energy']
        color: string
    }[] = [
        {
            field: 'moodScore',
            locale: checkInLocales.mood,
            color: wellnessColors.mood.primary
        },
        {
            field: 'painLevel',
            locale: checkInLocales.pain,
            color: wellnessColors.pain.primary
        },
        ...(FEATURES.wellnessEnergy
            ? [{
                field: 'energyLevel' as const,
                locale: checkInLocales.energy,
                color: wellnessColors.energy.primary
            }]
            : [])
    ]

    const shown = sliders.filter(slider => fields.includes(slider.field))

    return shown.map(({
        field,
        locale,
        color
    }) => (
        <GuestSlider
            key={field}
            label={t(locale.label)}
            minLabel={t(locale.min)}
            maxLabel={t(locale.max)}
            value={scores[field]}
            color={color}
            disabled={disabled}
            onChange={(value) => onChange(field, value)}
        />
    ))
}
