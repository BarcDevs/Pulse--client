import {
    afterEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

const loadAppDomain = async () => {
    vi.resetModules()

    return (await import('@/config')).default.appDomain
}

describe('config.appDomain', () => {
    afterEach(() => {
        vi.unstubAllEnvs()
    })

    it('uses NEXT_PUBLIC_HOSTNAME when it is set', async () => {
        vi.stubEnv('NEXT_PUBLIC_HOSTNAME', 'https://staging.example.com')

        expect(await loadAppDomain()).toBe('https://staging.example.com')
    })

    it('falls back to the live domain when NEXT_PUBLIC_HOSTNAME is unset', async () => {
        vi.stubEnv('NEXT_PUBLIC_HOSTNAME', '')

        expect(await loadAppDomain()).toBe('https://pulserehab.app')
    })

    it('drops a trailing slash so joined paths never get two', async () => {
        vi.stubEnv('NEXT_PUBLIC_HOSTNAME', 'https://pulserehab.app/')

        expect(await loadAppDomain()).toBe('https://pulserehab.app')
    })
})
