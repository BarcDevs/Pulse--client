import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

vi.mock(
    '@/api/index',
    () => ({
        api: {
            post: vi.fn(),
            get: vi.fn()
        }
    })
)

const captureReferral = vi.fn()

vi.mock('@/lib/referralCapture', () => ({
    captureReferral: () => captureReferral()
}))

import { api } from '@/api'
import { createGuest } from '@/api/auth'
import { ENDPOINTS } from '@/api/routes'

describe('createGuest and the referral cookie', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.mocked(api.post).mockResolvedValue({ data: { data: { user: { id: 'g1' } } } })
    })

    it('does not create the guest until the referral capture has finished', async () => {
        let finish: () => void = () => undefined
        captureReferral.mockReturnValue(new Promise<void>((resolve) => {
            finish = resolve
        }))

        const created = createGuest()
        await Promise.resolve()

        expect(api.post).not.toHaveBeenCalled()

        finish()
        await created

        expect(api.post).toHaveBeenCalledWith(
            ENDPOINTS.auth.guest,
            undefined,
            expect.anything()
        )
    })
})
