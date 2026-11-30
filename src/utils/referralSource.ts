const REFERRAL_PARAMS = {
    source: 'ref',
    utmSource: 'utm_source',
    utmCampaign: 'utm_campaign'
} as const
const REFERRAL_SENT_KEY = 'referral:sent'
const REFERRAL_PATTERN = /^[a-z0-9_.-]{1,60}$/

export type Referral = {
    source?: string
    utmSource?: string
    utmCampaign?: string
}

const readParam = (
    params: URLSearchParams,
    name: string
): string | undefined => {
    const value = params.get(name)?.trim().toLowerCase()

    return value && REFERRAL_PATTERN.test(value) ? value : undefined
}

// Same shape the server accepts, so a mangled value never costs a request.
// Any of the three may be missing; with none, there is nothing to send
export const getReferral = (search: string): Referral | null => {
    const params = new URLSearchParams(search)
    const referral: Referral = {}

    ;(Object.keys(REFERRAL_PARAMS) as (keyof Referral)[]).forEach(key => {
        const value = readParam(params, REFERRAL_PARAMS[key])

        if (value) referral[key] = value
    })

    return Object.keys(referral).length ? referral : null
}

// sessionStorage keeps the call to one per visit across reloads; the
// in-memory copy covers browsers that block storage
let memorySent: string | null = null

export const markReferralSent = (referral: Referral): boolean => {
    const key = JSON.stringify(referral)

    try {
        if (sessionStorage.getItem(REFERRAL_SENT_KEY) === key) return false
        sessionStorage.setItem(REFERRAL_SENT_KEY, key)
        return true
    } catch {
        if (memorySent === key) return false
        memorySent = key
        return true
    }
}
