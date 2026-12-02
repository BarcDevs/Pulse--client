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

import { CHAT_REPLY_TIMEOUT_MS } from '@/constants/chat'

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

    it('is not waiting before anything is sent', () => {
        const { result } = renderHook(() => useChat())

        expect(result.current.isWaitingForReply).toBe(false)
    })
})
