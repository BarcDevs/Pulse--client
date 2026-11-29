import { StrictMode } from 'react'

import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { renderHook } from '@testing-library/react'

import { useRecordReferral } from '@/hooks/useRecordReferral'

import type { Referral } from '@/utils/referralSource'

const recordReferral = vi.fn()

vi.mock('@/api/referral', () => ({
    recordReferral: (referral: Referral) => recordReferral(referral)
}))

const visit = (search: string) =>
    window.history.replaceState({}, '', `/${search}`)

describe('useRecordReferral', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()
        recordReferral.mockResolvedValue(undefined)
    })

    afterEach(() => visit(''))

    it('does nothing for a link with no referral params', () => {
        visit('?foo=bar')
        renderHook(() => useRecordReferral())

        expect(recordReferral).not.toHaveBeenCalled()
    })

    it('ignores values the server would reject', () => {
        visit('?ref=a%20b@c.com&utm_source=')
        renderHook(() => useRecordReferral())

        expect(recordReferral).not.toHaveBeenCalled()
    })

    it('sends the lowercased ref once on landing', () => {
        visit('?ref=Reddit-Post1')
        renderHook(() => useRecordReferral())

        expect(recordReferral).toHaveBeenCalledTimes(1)
        expect(recordReferral).toHaveBeenCalledWith({ source: 'reddit-post1' })
    })

    it('sends utm params without a ref', () => {
        visit('?utm_source=launch&utm_campaign=pulse')
        renderHook(() => useRecordReferral())

        expect(recordReferral).toHaveBeenCalledWith({
            utmSource: 'launch',
            utmCampaign: 'pulse'
        })
    })

    it('sends all three together and drops only the invalid one', () => {
        visit('?ref=r1&utm_source=reddit&utm_campaign=bad%20value')
        renderHook(() => useRecordReferral())

        expect(recordReferral).toHaveBeenCalledWith({
            source: 'r1',
            utmSource: 'reddit'
        })
    })

    it('sends once under Strict Mode', () => {
        visit('?ref=reddit-post1')
        renderHook(() => useRecordReferral(), { wrapper: StrictMode })

        expect(recordReferral).toHaveBeenCalledTimes(1)
    })

    it('does not resend after a reload in the same session', () => {
        visit('?ref=reddit-post1')
        renderHook(() => useRecordReferral()).unmount()
        renderHook(() => useRecordReferral())

        expect(recordReferral).toHaveBeenCalledTimes(1)
    })

    it('swallows a failed request', async () => {
        recordReferral.mockRejectedValue(new Error('400'))
        visit('?ref=reddit-post1')

        expect(() => renderHook(() => useRecordReferral())).not.toThrow()
        await Promise.resolve()
    })
})
