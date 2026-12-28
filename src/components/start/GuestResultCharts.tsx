'use client'

import { useTranslations } from 'next-intl'

import type { CheckIn } from '@/types/checkIn'

import { cn } from '@/lib/utils'
import { wellnessColors } from '@/lib/wellnessColors'

import { FEATURES } from '@/config/features'

import { checkInLocales } from '@/locales/checkInLocales'

import { GuestPointChart } from './GuestPointChart'

type GuestResultChartsProps = {
    checkIn: CheckIn
}

// A guest has one check-in and no history, so each chart is a single point
export const GuestResultCharts = ({
    checkIn
}: GuestResultChartsProps) => {
    const t = useTranslations()
    // Check-ins saved before energy was asked have no value to draw
    const energy = FEATURES.wellnessEnergy ? checkIn.energyLevel : null

    return (
        <div
            className={cn(
                'grid gap-4 md:gap-5',
                energy == null ? 'md:grid-cols-2' : 'md:grid-cols-3'
            )}
        >
            <GuestPointChart
                name={t(checkInLocales.mood.label)}
                value={checkIn.moodScore}
                color={wellnessColors.mood.primary}
            />
            <GuestPointChart
                name={t(checkInLocales.pain.label)}
                value={checkIn.painLevel}
                color={wellnessColors.pain.primary}
                isLowerBetter
            />
            {energy != null && (
                <GuestPointChart
                    name={t(checkInLocales.energy.label)}
                    value={energy}
                    color={wellnessColors.energy.primary}
                />
            )}
        </div>
    )
}
