import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

const fetchChatMessages = vi.fn()

vi.mock('@/api/chat', () => ({
    fetchChatMessages: (...args: unknown[]) => fetchChatMessages(...args)
}))

import { loadChatMessages } from '../loadChatMessages'

const message = (id: string) => ({
    id,
    role: 'user' as const,
    content: id,
    status: 'complete' as const,
    createdAt: '2026-12-02T10:00:00.000Z'
})

describe('loadChatMessages', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('keeps the order the server gives, oldest first', async () => {
        fetchChatMessages.mockResolvedValue({
            items: [message('first'), message('second'), message('last')],
            nextCursor: null
        })

        const messages = await loadChatMessages('c1')

        expect(messages.map(({ id }) => id)).toEqual(['first', 'second', 'last'])
    })

    it('follows the cursor until the last page', async () => {
        fetchChatMessages
            .mockResolvedValueOnce({
                items: [message('a'), message('b')],
                nextCursor: 'cursor-1'
            })
            .mockResolvedValueOnce({
                items: [message('c')],
                nextCursor: null
            })

        const messages = await loadChatMessages('c1')

        expect(messages.map(({ id }) => id)).toEqual(['a', 'b', 'c'])
        expect(fetchChatMessages.mock.calls[1][1]).toBe('cursor-1')
    })
})
