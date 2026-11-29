import { useEffect } from 'react'

import {
    getReferralSource,
    markReferralSent
} from '@/utils/referralSource'

import { recordReferral } from '@/api/referral'

export const useRecordReferral = () => {
    useEffect(() => {
        const source = getReferralSource(window.location.search)

        if (!source || !markReferralSent(source)) return

        recordReferral(source).catch(() => undefined)
    }, [])
}
