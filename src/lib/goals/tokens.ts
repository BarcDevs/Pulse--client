import {
    GoalStatus,
    GoalStatusToken
} from '@/types/goals'

export const GOAL_STATUS_TOKENS: Record<
    GoalStatus,
    GoalStatusToken
> = {
    [GoalStatus.ACTIVE]: {
        cardBg: 'bg-active-goal-bg hover:bg-active-goal-soft/50',
        cardBorder: 'ring-1 ring-active-goal/30',
        stripeGradient: 'var(--goal-stripe-active)',
        ribbonCn: 'bg-active-goal text-on-fill',
        dotCn: 'bg-active-goal',
        countBadgeCn: 'bg-active-goal-badge text-active-goal-badge-text',
        footerBg: 'bg-active-goal-soft/70',
        accentText: 'text-active-goal-text',
        progressFill: 'bg-active-goal',
        progressTrack: 'bg-active-goal-soft'
    },
    [GoalStatus.PAUSED]: {
        cardBg: 'bg-paused-goal-bg hover:bg-paused-goal-soft/50',
        cardBorder: 'ring-2 ring-paused-goal/30',
        stripeGradient: 'var(--goal-stripe-paused)',
        ribbonCn: 'bg-paused-goal text-on-fill',
        dotCn: 'bg-paused-goal',
        countBadgeCn: 'bg-paused-goal-badge text-paused-goal-badge-text',
        footerBg: 'bg-paused-goal-soft/70',
        accentText: 'text-paused-goal-text',
        progressFill: 'bg-paused-goal',
        progressTrack: 'bg-paused-goal-soft'
    },
    [GoalStatus.COMPLETED]: {
        cardBg: 'bg-completed-goal-bg hover:bg-completed-goal-soft/50',
        cardBorder: 'ring-1 ring-completed-goal/30',
        stripeGradient: 'var(--goal-stripe-completed)',
        ribbonCn: 'bg-completed-goal text-on-fill',
        dotCn: 'bg-completed-goal',
        countBadgeCn: 'bg-completed-goal-badge text-completed-goal-badge-text',
        footerBg: 'bg-completed-goal-soft/70',
        accentText: 'text-completed-goal-text',
        progressFill: 'bg-completed-goal',
        progressTrack: 'bg-completed-goal-soft'
    },
    [GoalStatus.ABANDONED]: {
        cardBg: 'bg-abandoned-goal-bg hover:bg-abandoned-goal-soft/50',
        cardBorder: 'ring-1 ring-abandoned-goal/30',
        stripeGradient: 'var(--goal-stripe-abandoned)',
        ribbonCn: 'bg-abandoned-goal text-on-fill',
        dotCn: 'bg-abandoned-goal',
        countBadgeCn: 'bg-abandoned-goal-badge text-abandoned-goal-badge-text',
        footerBg: 'bg-abandoned-goal-soft/70',
        accentText: 'text-abandoned-goal-text',
        progressFill: 'bg-abandoned-goal',
        progressTrack: 'bg-abandoned-goal-soft'
    }
}

export enum GoalBadgeKey {
    NOT_STARTED = 'NOT_STARTED',
    IN_PROGRESS = 'IN_PROGRESS',
    ON_TRACK = 'ON_TRACK',
    COMPLETE = 'COMPLETE'
}

export type GoalBadge = GoalBadgeKey
