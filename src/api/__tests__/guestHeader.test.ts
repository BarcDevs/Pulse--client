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

vi.mock('@/lib/referralCapture', () => ({
    captureReferral: () => Promise.resolve()
}))

vi.mock('@/lib/csrf', () => ({
    getCsrfToken: () => null,
    setCsrfToken: vi.fn()
}))

import { api } from '@/api'
import {
    createGuest,
    upgradeGuest
} from '@/api/auth'
import { ENDPOINTS } from '@/api/routes'

const GUEST_CONFIG = { headers: { 'X-Requested-With': 'XMLHttpRequest' } }

describe('guest sign-in sends X-Requested-With', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.mocked(api.post).mockResolvedValue({
            status: 200,
            data: { data: { user: { id: 'g1' } } }
        })
    })

    it('createGuest sends the header', async () => {
        await createGuest()

        expect(api.post).toHaveBeenCalledWith(
            ENDPOINTS.auth.guest,
            undefined,
            GUEST_CONFIG
        )
    })

    it('upgradeGuest sends the header on its CSRF refresh call', async () => {
        await upgradeGuest({} as Parameters<typeof upgradeGuest>[0])

        expect(api.post).toHaveBeenNthCalledWith(
            1,
            ENDPOINTS.auth.guest,
            undefined,
            GUEST_CONFIG
        )
    })
})
