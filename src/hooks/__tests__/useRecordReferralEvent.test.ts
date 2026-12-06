import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { renderHook } from '@testing-library/react'

const recordReferralEvent = vi.fn()

vi.mock('@/api/referral', () => ({
    recordReferralEvent: (type: string) => recordReferralEvent(type)
}))

describe('useRecordReferralEvent', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.resetModules()
        recordReferralEvent.mockResolvedValue(undefined)
    })

    const load = async () =>
        (await import('@/hooks/useRecordReferralEvent')).useRecordReferralEvent

    it('sends the step once, however often it renders', async () => {
        const useRecordReferralEvent = await load()
        const { rerender } = renderHook(() => useRecordReferralEvent('dashboard'))
        rerender()

        expect(recordReferralEvent).toHaveBeenCalledTimes(1)
        expect(recordReferralEvent).toHaveBeenCalledWith('dashboard')
    })

    it('waits until the step is active', async () => {
        const useRecordReferralEvent = await load()
        const { rerender } = renderHook(
            ({ active }) => useRecordReferralEvent('saveDialog', active),
            { initialProps: { active: false } }
        )
        expect(recordReferralEvent).not.toHaveBeenCalled()

        rerender({ active: true })

        expect(recordReferralEvent).toHaveBeenCalledWith('saveDialog')
    })

    it('swallows a failed request', async () => {
        recordReferralEvent.mockRejectedValue(new Error('offline'))
        const useRecordReferralEvent = await load()

        expect(() => renderHook(() => useRecordReferralEvent('dashboard')))
            .not.toThrow()
    })
})
