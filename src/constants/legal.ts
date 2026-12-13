import { LegalCalloutTone, LegalVersionsType } from '@/types/legal'

export const PRIVACY_UPDATED_DATE = '2026-12-13'
export const TERMS_UPDATED_DATE = '2026-04-28'
export const ACCESSIBILITY_UPDATED_DATE = '2026-12-09'

// Consent is recorded since this release. An account made before it accepted
// an older text, a newer account without a record never accepted any
export const CONSENT_RECORDED_SINCE = '2026-12-10T14:00:00Z'

// Sent with signup so the server records which text the user accepted
export const LEGAL_VERSIONS: LegalVersionsType = {
    termsVersion: TERMS_UPDATED_DATE,
    privacyVersion: PRIVACY_UPDATED_DATE
}

export const PRIVACY_CALLOUT_TONES: LegalCalloutTone[] = ['info']
export const TERMS_CALLOUT_TONES: LegalCalloutTone[] = ['warn']
export const ACCESSIBILITY_CALLOUT_TONES: LegalCalloutTone[] = ['info']

export const PRIVACY_SECTION_IDS = [
    'overview',
    'controller',
    'data-we-collect',
    'cookies',
    'how-we-use',
    'sharing',
    'security',
    'your-rights',
    'retention',
    'children',
    'changes'
] as const

export const TERMS_SECTION_IDS = [
    'agreement',
    'eligibility',
    'your-account',
    'medical',
    'community',
    'content',
    'subscriptions',
    'termination',
    'liability',
    'changes',
    'contact'
] as const

export const ACCESSIBILITY_SECTION_IDS = [
    'commitment',
    'standard',
    'adjustments',
    'limitations',
    'coordinator',
    'updated'
] as const
