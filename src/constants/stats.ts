export const STAT_LABELS = [
    'MOOD',
    'PAIN',
    'ENERGY',
    'STREAK',
    'MILESTONES_COMPLETED'
] as const

export type StatLabel = typeof STAT_LABELS[number]
