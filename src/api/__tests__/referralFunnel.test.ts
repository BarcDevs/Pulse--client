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
            get: vi.fn()
        }
    })
)

import { api } from '@/api/index'
import { fetchReferralFunnel } from '@/api/referral'
import { ENDPOINTS } from '@/api/routes'

describe('fetchReferralFunnel', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('calls GET on the funnel endpoint and returns the data payload', async () => {
        const sources = [{ source: 'reddit-post1', visits: 4 }]
        vi.mocked(api.get).mockResolvedValueOnce({
            data: { data: sources }
        })

        const result = await fetchReferralFunnel()

        expect(api.get).toHaveBeenCalledWith(ENDPOINTS.referral.funnel)
        expect(result).toEqual(sources)
    })
})
