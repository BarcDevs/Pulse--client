// @vitest-environment node
import {
    describe,
    expect,
    it
} from 'vitest'

import nextConfig from '../../next.config'

// One year in seconds, the value the browser receives
const ONE_YEAR_CACHE = 'public, max-age=31536000'

const cacheControlFor = async (source: string) => {
    const rules = await nextConfig.headers!()
    const rule = rules.find((entry) => entry.source === source)

    return rule?.headers.find((header) => header.key === 'Cache-Control')?.value
}

describe('static asset caching', () => {
    it('lets browsers keep logos for a year', async () => {
        expect(await cacheControlFor('/logos/:path*')).toBe(ONE_YEAR_CACHE)
    })

    it('lets browsers keep public assets for a year', async () => {
        expect(await cacheControlFor('/assets/:path*')).toBe(ONE_YEAR_CACHE)
    })
})
