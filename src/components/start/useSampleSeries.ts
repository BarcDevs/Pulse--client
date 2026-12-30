import { useTranslations } from 'next-intl'

import { wellnessColors } from '@/lib/wellnessColors'

import {
    SAMPLE_BLOCK_ENERGY,
    SAMPLE_BLOCK_MOOD,
    SAMPLE_BLOCK_PAIN
} from '@/constants/guestChart'

import { FEATURES } from '@/config/features'

import { checkInLocales } from '@/locales/checkInLocales'

export const useSampleSeries = () => {
    const t = useTranslations()

    return [
        {
            key: 'mood',
            name: t(checkInLocales.mood.label),
            color: wellnessColors.mood.primary,
            scores: SAMPLE_BLOCK_MOOD
        },
        {
            key: 'pain',
            name: t(checkInLocales.pain.label),
            color: wellnessColors.pain.primary,
            scores: SAMPLE_BLOCK_PAIN
        },
        ...(FEATURES.wellnessEnergy
            ? [{
                key: 'energy',
                name: t(checkInLocales.energy.label),
                color: wellnessColors.energy.primary,
                scores: SAMPLE_BLOCK_ENERGY
            }]
            : [])
    ]
}
