import {
    describe,
    expect,
    it
} from 'vitest'

import { getQueryClient } from '@/lib/queryClient'

describe('queryClient', () => {
    it('never repeats a failed write by itself', () => {
        expect(getQueryClient().getDefaultOptions().mutations?.retry).toBe(false)
    })
})
