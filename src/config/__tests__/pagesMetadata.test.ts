import {
    afterEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

const SITE_ORIGIN = 'https://pulserehab.app'

const canonicalFor = async (path: string) => {
    vi.resetModules()
    const { createPageMetadata } = await import('@/config/pagesMetadata')
    const metadata = createPageMetadata({
        title: 'Page',
        description: 'Page',
        path
    })

    return {
        canonical: metadata.alternates?.canonical,
        ogUrl: metadata.openGraph?.url
    }
}

describe('createPageMetadata', () => {
    afterEach(() => {
        vi.unstubAllEnvs()
    })

    it.each([
        ['', '/', `${SITE_ORIGIN}/`],
        ['', '/community', `${SITE_ORIGIN}/community`],
        [`${SITE_ORIGIN}/`, '/', `${SITE_ORIGIN}/`],
        [`${SITE_ORIGIN}/`, '/community', `${SITE_ORIGIN}/community`]
    ])('with hostname "%s", %s has canonical %s and no double slash', async (hostname, path, expected) => {
        vi.stubEnv('NEXT_PUBLIC_HOSTNAME', hostname)

        const { canonical, ogUrl } = await canonicalFor(path)

        expect(canonical).toBe(expected)
        expect(ogUrl).toBe(expected)
    })
})
