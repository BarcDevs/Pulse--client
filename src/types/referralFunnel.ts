import type { StartFunnelEventType } from '@/api/referral'

export type FunnelStep =
    'visited' | 'guest' | 'checkedIn' | 'saveDialog' | 'signedUp' | 'dashboard'

export type FunnelReferral = {
    id: string
    createdAt: string
    furthestStep: FunnelStep
    signupMethod: 'google' | 'email' | null
    emailVerified: boolean
    checkIns: number
    hoursToSignup: number | null
    returnedD1: boolean
    returnedD7: boolean
}

export type FunnelSource = {
    source: string
    visits: number
    guests: number
    checkedIn: number
    saveDialog: number
    signedUp: number
    dashboard: number
    noCheckIn: number
    returnedD1: number
    returnedD7: number
    signedUpGoogle: number
    signedUpEmail: number
    emailVerified: number
    medianHoursToSignup: number | null
    referrals: FunnelReferral[]
}

export type StartFunnelCounts = Record<StartFunnelEventType, number>
