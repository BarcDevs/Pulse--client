import { dayInMs, minuteInMs } from '@/constants/time'

type Config = {
    hostname: string
    appDomain: string
    serverApiVersion: string
    loginDuration: number
    isDev: boolean
    appVersion: string

    communityDraftTtl: number
    communityDraftTtlMinutes: number

    profileDraftTtl: number
    profileDraftTtlMinutes: number

    replaysSessionSampleRate: number

    sentryDsn: string
}

const requiredEnv = (value: string | undefined) => {
    if (!value)
        throw new Error('NEXT_PUBLIC_SERVER_API_VERSION is required')

    return value
}

const withoutTrailingSlash = (url: string) => url.replace(/\/+$/, '')

const config: Config = {
    hostname: process.env.NEXT_PUBLIC_HOSTNAME || 'http://localhost:5173',
    appDomain: withoutTrailingSlash(
        process.env.NEXT_PUBLIC_HOSTNAME || 'https://pulserehab.app'
    ),
    serverApiVersion: requiredEnv(process.env.NEXT_PUBLIC_SERVER_API_VERSION),
    isDev: process.env.NODE_ENV === 'development',
    appVersion: process.env.APP_VERSION || '0.0.0',
    loginDuration: 7 * dayInMs,
    communityDraftTtlMinutes: 5,
    get communityDraftTtl() {
        return this.communityDraftTtlMinutes * minuteInMs
    },

    profileDraftTtlMinutes: 30,
    get profileDraftTtl() {
        return this.profileDraftTtlMinutes * minuteInMs
    },

    replaysSessionSampleRate: (() => {
        const raw = process.env.NEXT_PUBLIC_SENTRY_REPLAYS_SESSION_SAMPLE_RATE
        const parsed = Number(raw)

        if (isNaN(parsed)) {
            throw new Error(
                'NEXT_PUBLIC_SENTRY_REPLAYS_SESSION_SAMPLE_RATE must be a valid number'
            )
        }

        return parsed
    })(),

    sentryDsn: process.env.NEXT_PUBLIC_SENTRY_DSN || ''
}

export const isDev = config.isDev

export default config
