import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    renderHook
} from '@testing-library/react'

import {
    CHAT_REPLY_POLL_MS,
    CHAT_REPLY_TIMEOUT_MS
} from '@/constants/chat'

const sendChatMessage = vi.fn()
const fetchChatMessages = vi.fn()

vi.mock('next-intl', () => ({
    useLocale: () => 'en-US'
}))

vi.mock('@/api/chat', () => ({
    sendChatMessage: (...args: unknown[]) => sendChatMessage(...args),
    fetchChatMessages: (...args: unknown[]) => fetchChatMessages(...args)
}))

import { useChat } from '../useChat'

class FakeSocket {
    onopen: (() => void) | null = null
    onmessage: (() => void) | null = null
    onclose: (() => void) | null = null
    close = vi.fn()
}

describe('useChat reply wait', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.stubGlobal('WebSocket', FakeSocket)
        sendChatMessage.mockResolvedValue({
            conversationId: 'c1',
            messageId: 'm1',
            status: 'accepted'
        })
    })

    afterEach(() => {
        vi.useRealTimers()
        vi.unstubAllGlobals()
        vi.clearAllMocks()
    })

    it('waits for a reply after sending, then shows an error on timeout', async () => {
        const { result } = renderHook(() => useChat())

        await act(async () => {
            await result.current.send('hello')
        })

        expect(result.current.isWaitingForReply).toBe(true)
        expect(result.current.hasError).toBe(false)

        act(() => {
            vi.advanceTimersByTime(CHAT_REPLY_TIMEOUT_MS)
        })

        expect(result.current.hasError).toBe(true)
        expect(result.current.isWaitingForReply).toBe(false)
    })

    it('shows the message at once, before the server answers', async () => {
        let resolveSend: (value: unknown) => void = () => undefined

        sendChatMessage.mockReturnValue(new Promise((resolve) => {
            resolveSend = resolve
        }))

        const { result } = renderHook(() => useChat())
        let sent: Promise<boolean> = Promise.resolve(false)

        act(() => {
            sent = result.current.send('hello')
        })

        expect(result.current.messages).toHaveLength(1)
        expect(result.current.messages[0].content).toBe('hello')
        expect(result.current.messages[0].id).toMatch(/^pending-/)

        await act(async () => {
            resolveSend({
                conversationId: 'c1',
                messageId: 'm1',
                status: 'accepted'
            })
            await sent
        })

        expect(result.current.messages).toHaveLength(1)
        expect(result.current.messages[0].id).toBe('m1')
    })

    it('takes the message back and flags an error when the send fails', async () => {
        sendChatMessage.mockRejectedValue(new Error('network'))

        const { result } = renderHook(() => useChat())
        let isSent = true

        await act(async () => {
            isSent = await result.current.send('hello')
        })

        expect(isSent).toBe(false)
        expect(result.current.messages).toHaveLength(0)
        expect(result.current.hasError).toBe(true)
    })

    it('stops polling for a stored reply once the reply timeout shows the error', async () => {
        fetchChatMessages.mockResolvedValue({
            items: [
                {
                    id: 'm1',
                    role: 'user',
                    content: 'hello',
                    status: 'complete',
                    createdAt: '2026-12-02T10:00:00.000Z'
                },
                {
                    id: 'a1',
                    role: 'assistant',
                    content: '',
                    status: 'streaming',
                    createdAt: '2026-12-02T10:00:01.000Z'
                }
            ],
            nextCursor: null
        })

        const { result } = renderHook(() => useChat())

        await act(async () => {
            await result.current.openConversation('c1')
        })

        expect(result.current.isWaitingForReply).toBe(true)

        act(() => {
            vi.advanceTimersByTime(CHAT_REPLY_TIMEOUT_MS)
        })

        expect(result.current.hasError).toBe(true)

        const callsAtTimeout = fetchChatMessages.mock.calls.length

        act(() => {
            vi.advanceTimersByTime(CHAT_REPLY_POLL_MS * 5)
        })

        expect(fetchChatMessages.mock.calls.length).toBe(callsAtTimeout)
    })

    it('shows the error when the polled reply turns out failed on the server', async () => {
        const stored = (status: string) => ({
            items: [
                {
                    id: 'm1',
                    role: 'user',
                    content: 'hello',
                    status: 'complete',
                    createdAt: '2026-12-02T10:00:00.000Z'
                },
                {
                    id: 'a1',
                    role: 'assistant',
                    content: '',
                    status,
                    createdAt: '2026-12-02T10:00:01.000Z'
                }
            ],
            nextCursor: null
        })

        fetchChatMessages.mockResolvedValueOnce(stored('streaming'))
        fetchChatMessages.mockResolvedValue(stored('failed'))

        const { result } = renderHook(() => useChat())

        await act(async () => {
            await result.current.openConversation('c1')
        })

        await act(async () => {
            await vi.advanceTimersByTimeAsync(CHAT_REPLY_POLL_MS)
        })

        expect(result.current.hasError).toBe(true)
        expect(result.current.isWaitingForReply).toBe(false)
    })

    it('is not waiting before anything is sent', () => {
        const { result } = renderHook(() => useChat())

        expect(result.current.isWaitingForReply).toBe(false)
    })
})
