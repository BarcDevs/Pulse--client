import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

const post = vi.fn()
const get = vi.fn()

vi.mock('@/api/index', () => ({
    api: {
        post: (...args: unknown[]) => post(...args),
        get: (...args: unknown[]) => get(...args)
    }
}))

import {
    fetchChatConversations,
    fetchChatMessages,
    sendChatMessage
} from '../chat'

// The Node server wraps every answer as { message, data }
describe('chat api', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('unwraps the accepted message', async () => {
        post.mockResolvedValue({
            data: {
                message: 'Message accepted',
                data: {
                    conversationId: 'c1',
                    messageId: 'm1',
                    status: 'accepted'
                }
            }
        })

        const accepted = await sendChatMessage('hi', 'en', null)

        expect(accepted.conversationId).toBe('c1')
    })

    it('unwraps the conversations page', async () => {
        get.mockResolvedValue({
            data: {
                message: 'Conversations found',
                data: {
                    items: [{
                        id: 'c1',
                        title: 'Hi',
                        updatedAt: '2026-12-02T10:00:00.000Z'
                    }],
                    nextCursor: null
                }
            }
        })

        const page = await fetchChatConversations()

        expect(page.items).toHaveLength(1)
    })

    it('unwraps the messages page', async () => {
        get.mockResolvedValue({
            data: {
                message: 'Messages found',
                data: {
                    items: [],
                    nextCursor: null
                }
            }
        })

        const page = await fetchChatMessages('c1')

        expect(page.items).toEqual([])
    })
})
