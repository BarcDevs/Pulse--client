import { ElementType } from 'react'

import {
    Activity,
    BatteryCharging,
    CalendarCheck,
    Flame,
    Heart,
    Smile,
    TrendingDown,
    Trophy,
    Zap
} from 'lucide-react'

import type { ObservationType } from '@/types/insight'

export const observationIconMap: Record<ObservationType, ElementType> = {
    activity_consistency: Activity,
    checkin_consistency: CalendarCheck,
    streak_consistency: Flame,
    mood_stability: Heart,
    pain_improvement: TrendingDown,
    energy_improvement: BatteryCharging,
    better_days_pattern: Zap
}

export const dashboardStatsIconMap = {
    MOOD: Smile,
    PAIN: Activity,
    ENERGY: Zap,
    STREAK: Flame,
    MILESTONES_COMPLETED: Trophy
}

export const dashboardStatsStyleMap = {
    MOOD: {
        iconColor: 'text-primary',
        iconBg: 'bg-primary-light',
        descriptionColor: 'text-primary'
    },
    PAIN: {
        descriptionColor: 'text-warning',
        iconColor: 'text-destructive',
        iconBg: 'bg-red-50 dark:bg-destructive-light'
    },
    ENERGY: {
        iconColor: 'text-cyan-600 dark:text-(--wellness-energy)',
        iconBg: 'bg-cyan-50 dark:bg-(--wellness-energy-fill)',
        descriptionColor: undefined
    },
    STREAK: {
        iconColor: 'text-warning',
        iconBg: 'bg-amber-50 dark:bg-streak-icon-bg',
        descriptionColor: undefined
    },
    MILESTONES_COMPLETED: {
        iconColor: 'text-secondary',
        iconBg: 'bg-secondary-light',
        descriptionColor: undefined
    }
}
