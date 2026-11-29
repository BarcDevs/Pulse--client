const REFERRAL_PARAM = 'ref'
const REFERRAL_SENT_KEY = 'referral:sent'
const REFERRAL_PATTERN = /^[a-z0-9_-]{1,40}$/

// Same shape the server accepts, so a mangled link never costs a request
export const getReferralSource = (search: string): string | null => {
    const source = new URLSearchParams(search)
        .get(REFERRAL_PARAM)
        ?.trim()
        .toLowerCase()

    return source && REFERRAL_PATTERN.test(source) ? source : null
}

// sessionStorage keeps the call to one per visit across reloads; the
// in-memory copy covers browsers that block storage
let memorySentSource: string | null = null

export const markReferralSent = (source: string): boolean => {
    try {
        if (sessionStorage.getItem(REFERRAL_SENT_KEY) === source) return false
        sessionStorage.setItem(REFERRAL_SENT_KEY, source)
        return true
    } catch {
        if (memorySentSource === source) return false
        memorySentSource = source
        return true
    }
}
