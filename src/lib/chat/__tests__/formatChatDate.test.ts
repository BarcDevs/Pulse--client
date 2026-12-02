import { describe, expect, it } from 'vitest'

import { formatChatDate } from '../formatChatDate'

const now = new Date(2026, 10, 20, 15, 0)

describe('formatChatDate', () => {
    it('says Today for a conversation updated today', () => {
        expect(formatChatDate(new Date(2026, 10, 20, 9, 0).toISOString(), 'en-US', now))
            .toBe('Today')
    })

    it('says Yesterday for the day before', () => {
        expect(formatChatDate(new Date(2026, 10, 19, 23, 0).toISOString(), 'en-US', now))
            .toBe('Yesterday')
    })

    it('uses a short date for older conversations', () => {
        expect(formatChatDate(new Date(2026, 10, 6, 12, 0).toISOString(), 'en-US', now))
            .toBe('Nov 6')
    })
})
