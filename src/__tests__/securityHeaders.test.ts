// @vitest-environment node
import {
    describe,
    expect,
    it
} from 'vitest'

import nextConfig from '../../next.config'

const PAGES_SOURCE = '/((?!api/).*)'

const pageHeader = async (key: string) => {
    const rules = await nextConfig.headers!()
    const pages = rules.find((rule) => rule.source === PAGES_SOURCE)

    return pages?.headers.find((header) => header.key === key)?.value
}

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
