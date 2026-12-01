import {
    getReferral,
    markReferralSent
} from '@/utils/referralSource'

import { recordReferral } from '@/api/referral'

let pending: Promise<void> | null = null

// Resolves once the server holds the visitor's referral cookie, or at once when the link
// carries none or it was already sent this visit. Callers during the request share it, so
// the guest created on landing is never created before the cookie exists
export const captureReferral = (): Promise<void> => {
    if (pending) return pending

    const referral = getReferral(window.location.search)

    if (!referral || !markReferralSent(referral)) return Promise.resolve()

    pending = recordReferral(referral)
        .catch(() => undefined)
        .finally(() => {
            pending = null
        })

    return pending
}
