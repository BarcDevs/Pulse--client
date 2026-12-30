import { useTranslations } from 'next-intl'

import { Zap } from 'lucide-react'

import type { FormControlProps } from '@/types/forms'

import { SliderCard } from '@/components/shared/inputs/SliderCard'

import { wellnessColors } from '@/lib/wellnessColors'

import { checkInLocales } from '@/locales/checkInLocales'
import type { CheckInSchema } from '@/validations/forms/checkInSchema'

type CheckInEnergyProps = FormControlProps<CheckInSchema>

export const CheckInEnergy = ({
    watch,
    setValueAction
}: CheckInEnergyProps) => {
    const t = useTranslations()
    const energy = watch('energyLevel')

    const handleEnergyChange = (value: number) =>
        setValueAction('energyLevel', value)

    return (
        <SliderCard
            icon={Zap}
            label={t(checkInLocales.energy.label)}
            minLabel={t(checkInLocales.energy.min)}
            maxLabel={t(checkInLocales.energy.max)}
            value={energy}
            onChange={handleEnergyChange}
            color={wellnessColors.energy.primary}
            tintColor={wellnessColors.energy.fill}
        />
    )
}
