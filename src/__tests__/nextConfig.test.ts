// @vitest-environment node
import {
    describe,
    expect,
    it
} from 'vitest'

import {
    LEGACY_CHECK_IN_ROUTES,
    ROUTES
} from '@/constants/routes'

import nextConfig from '../../next.config'

// Every next.config.ts test lives in this one file: importing the config
// loads a native file watcher (via next-intl), which fails when a second
// test file in the same run loads it too

const PAGES_SOURCE = '/((?!api/).*)'

// One year in seconds, the value the browser receives
const ONE_YEAR_CACHE = 'public, max-age=31536000'

const headerFor = async (source: string, key: string) => {
    const rules = await nextConfig.headers!()
    const rule = rules.find((entry) => entry.source === source)

    return rule?.headers.find((header) => header.key === key)?.value
}

const pageHeader = (key: string) => headerFor(PAGES_SOURCE, key)

describe('page security headers', () => {
    it('sends HSTS for two years, with subdomains and preload', async () => {
        const hsts = await pageHeader('Strict-Transport-Security')

        // The value the browser receives: two years in seconds
        expect(hsts).toBe('max-age=63072000; includeSubDomains; preload')
    })

    it('isolates the browsing context with a same-origin COOP', async () => {
        expect(await pageHeader('Cross-Origin-Opener-Policy')).toBe('same-origin')
    })

    // credentialless, not require-corp: require-corp blocks Google avatars
    it('isolates embedded resources with COEP credentialless', async () => {
        expect(await pageHeader('Cross-Origin-Embedder-Policy')).toBe('credentialless')
    })
})

describe('static asset caching', () => {
    it('lets browsers keep logos for a year', async () => {
        expect(await headerFor('/logos/:path*', 'Cache-Control')).toBe(ONE_YEAR_CACHE)
    })

    it('lets browsers keep public assets for a year', async () => {
        expect(await headerFor('/assets/:path*', 'Cache-Control')).toBe(ONE_YEAR_CACHE)
    })
})

describe('Sentry bundle size', () => {
    // false removes the SDK's debug logging code from the browser bundle
    it('builds Sentry without its debug logging', () => {
        expect(nextConfig.compiler?.define?.__SENTRY_DEBUG__).toBe(false)
    })
})

describe('old check-in addresses', () => {
    it.each(LEGACY_CHECK_IN_ROUTES)('sends %s to /check-in/new', async (source) => {
        const redirects = await nextConfig.redirects?.()

        expect(redirects).toContainEqual({
            source,
            destination: ROUTES.CHECK_IN_NEW,
            permanent: false
        })
    })
})
