import { useEffect } from 'react'

import {
    getReferral,
    markReferralSent
} from '@/utils/referralSource'

import { recordReferral } from '@/api/referral'

export const useRecordReferral = () => {
    useEffect(() => {
        const referral = getReferral(window.location.search)

        if (!referral || !markReferralSent(referral)) return

        recordReferral(referral).catch(() => undefined)
    }, [])
}
