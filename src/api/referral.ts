import type { FunnelSource, StartFunnelCounts } from '@/types/referralFunnel'
import type { Response } from '@/types/responses'

import type { Referral } from '@/utils/referralSource'

import { api } from '@/api/index'
import { ENDPOINTS } from '@/api/routes'

export const recordReferral = async (
    referral: Referral
): Promise<void> => {
    await api.post(
        ENDPOINTS.referral.base,
        referral
    )
}

// Anonymous steps of the guest page `/start`, counted for every visitor
export type StartFunnelEventType = 'formShown' | 'sliderMoved' | 'submitted' | 'submitFailed'

export type ReferralEventType = 'saveDialog' | 'dashboard' | StartFunnelEventType

export const recordReferralEvent = async (
    type: ReferralEventType
): Promise<void> => {
    await api.post(
        ENDPOINTS.referral.events,
        { type }
    )
}

export const fetchReferralFunnel = async (): Promise<FunnelSource[]> => {
    const res = await api.get<Response<FunnelSource[]>>(
        ENDPOINTS.referral.funnel
    )
    return res.data.data
}

export const fetchStartFunnel = async (): Promise<StartFunnelCounts> => {
    const res = await api.get<Response<StartFunnelCounts>>(
        ENDPOINTS.referral.startFunnel
    )
    return res.data.data
}
