import { describe, expect, it } from 'vitest'

import { createPageMetadata } from '@/config/pagesMetadata'

const SITE_ORIGIN = 'https://pulserehab.app'

describe('createPageMetadata', () => {
    it('points the canonical url at the live domain', () => {
        const metadata = createPageMetadata({
            title: 'Community',
            description: 'Community',
            path: '/community'
        })

        expect(metadata.alternates?.canonical).toBe(`${SITE_ORIGIN}/community`)
    })

    it('does not double the slash for the home page', () => {
        const metadata = createPageMetadata({
            title: 'Home',
            description: 'Home',
            path: '/'
        })

        expect(metadata.alternates?.canonical).toBe(`${SITE_ORIGIN}/`)
        expect(metadata.openGraph?.url).toBe(`${SITE_ORIGIN}/`)
    })
})
