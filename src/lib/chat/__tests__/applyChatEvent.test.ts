import { describe, expect, it } from 'vitest'

import type { ChatSocketEvent } from '@/types/chat'

import { applyChatEvent } from '../applyChatEvent'

const buildEvent = (
    type: ChatSocketEvent['type'],
    seq: number,
    text?: string
): ChatSocketEvent => ({
    type,
    conversation_id: 'c1',
    message_id: 'm1',
    request_id: 'r1',
    seq,
    data: { text }
})

describe('applyChatEvent', () => {
    it('appends deltas and ignores a duplicate seq', () => {
        let messages = applyChatEvent([], buildEvent('message.delta', 0, 'Hel'))

        messages = applyChatEvent(messages, buildEvent('message.delta', 1, 'lo'))
        messages = applyChatEvent(messages, buildEvent('message.delta', 1, 'lo'))

        expect(messages).toHaveLength(1)
        expect(messages[0].content).toBe('Hello')
        expect(messages[0].status).toBe('streaming')
    })

    it('replaces the content with the full text on complete', () => {
        let messages = applyChatEvent([], buildEvent('message.delta', 0, 'Hel'))

        messages = applyChatEvent(messages, buildEvent('message.complete', 2, 'Hello there'))

        expect(messages[0].content).toBe('Hello there')
        expect(messages[0].status).toBe('complete')
    })

    it('shows the safe replacement text when blocked', () => {
        const messages = applyChatEvent(
            [],
            buildEvent('message.blocked', 0, 'Safe text')
        )

        expect(messages[0].content).toBe('Safe text')
        expect(messages[0].status).toBe('blocked')
    })

    it('keeps the suggestions sent with the complete event', () => {
        const event: ChatSocketEvent = {
            ...buildEvent('message.complete', 1, 'Hi'),
            data: {
                text: 'Hi',
                suggestions: ['Try grounding']
            }
        }

        const messages = applyChatEvent([], event)

        expect(messages[0].suggestions).toEqual(['Try grounding'])
    })

    it('marks the reply when the fallback model wrote it', () => {
        const event: ChatSocketEvent = {
            ...buildEvent('message.complete', 1, 'Hi'),
            data: { text: 'Hi', fallback_used: true }
        }

        const messages = applyChatEvent(
            applyChatEvent([], buildEvent('message.delta', 0, 'H')),
            event
        )

        expect(messages[0].fallbackUsed).toBe(true)
    })
})
