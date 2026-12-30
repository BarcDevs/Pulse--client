import { useEffect } from 'react'

import type { ReferralEventType } from '@/api/referral'
import { recordReferralEvent } from '@/api/referral'

const sent = new Set<ReferralEventType>()

// Tells the server once per tab session that a user reached a funnel step. The
// `/start` steps are counted anonymously for everyone; for the other steps the
// server keeps the first time and ignores users with no referral. A failure
// here is never shown
export const useRecordReferralEvent = (
    type: ReferralEventType,
    isActive = true
) => {
    useEffect(() => {
        if (!isActive || sent.has(type)) return
        sent.add(type)

        recordReferralEvent(type).catch(() => undefined)
    }, [type, isActive])
}
