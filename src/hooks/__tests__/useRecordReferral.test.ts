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

const recordReferral = vi.fn()

vi.mock('@/api/referral', () => ({
    recordReferral: (source: string) => recordReferral(source)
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

    it('does nothing without a ref param', () => {
        visit('?utm_source=launch')
        renderHook(() => useRecordReferral())

        expect(recordReferral).not.toHaveBeenCalled()
    })

    it('ignores a source the server would reject', () => {
        visit('?ref=a%20b@c.com')
        renderHook(() => useRecordReferral())

        expect(recordReferral).not.toHaveBeenCalled()
    })

    it('sends the lowercased source once on landing', () => {
        visit('?ref=Reddit-Post1')
        renderHook(() => useRecordReferral())

        expect(recordReferral).toHaveBeenCalledTimes(1)
        expect(recordReferral).toHaveBeenCalledWith('reddit-post1')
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
