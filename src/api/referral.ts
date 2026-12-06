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

export type ReferralEventType = 'saveDialog' | 'dashboard'

export const recordReferralEvent = async (
    type: ReferralEventType
): Promise<void> => {
    await api.post(
        ENDPOINTS.referral.events,
        { type }
    )
}
