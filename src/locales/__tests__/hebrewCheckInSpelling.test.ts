import {
    describe,
    expect,
    it
} from 'vitest'

import messages from '../../../messages/he-IL.json'

describe('Hebrew copy', () => {
    it('writes check-in as two words, with no hyphen', () => {
        expect(JSON.stringify(messages)).not.toMatch(/צ.ק-אין/)
    })
})
