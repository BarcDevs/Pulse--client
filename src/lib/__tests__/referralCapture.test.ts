import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { captureReferral } from '@/lib/referralCapture'

const recordReferral = vi.fn()

vi.mock('@/api/referral', () => ({
    recordReferral: (referral: unknown) => recordReferral(referral)
}))

const visit = (search: string) =>
    window.history.replaceState({}, '', `/${search}`)

describe('captureReferral', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()
    })

    afterEach(() => visit(''))

    it('resolves at once and sends nothing for a link without referral params', async () => {
        visit('?foo=bar')

        await captureReferral()

        expect(recordReferral).not.toHaveBeenCalled()
    })

    it('resolves only after the referral request has finished', async () => {
        let finish: () => void = () => undefined
        recordReferral.mockReturnValue(new Promise<void>((resolve) => {
            finish = resolve
        }))
        visit('?ref=reddit-post1')
        const done = vi.fn()

        const captured = captureReferral().then(done)
        await Promise.resolve()

        expect(done).not.toHaveBeenCalled()

        finish()
        await captured

        expect(done).toHaveBeenCalledTimes(1)
    })

    it('shares one request between callers while it is in flight', async () => {
        let finish: () => void = () => undefined
        recordReferral.mockReturnValue(new Promise<void>((resolve) => {
            finish = resolve
        }))
        visit('?ref=reddit-post1')

        const first = captureReferral()
        const second = captureReferral()
        finish()
        await Promise.all([first, second])

        expect(recordReferral).toHaveBeenCalledTimes(1)
    })

    it('does not send again for a later caller in the same visit', async () => {
        recordReferral.mockResolvedValue(undefined)
        visit('?ref=reddit-post1')

        await captureReferral()
        await captureReferral()

        expect(recordReferral).toHaveBeenCalledTimes(1)
    })

    it('still resolves when the request fails', async () => {
        recordReferral.mockRejectedValue(new Error('500'))
        visit('?ref=reddit-post1')

        await expect(captureReferral()).resolves.toBeUndefined()
    })
})
