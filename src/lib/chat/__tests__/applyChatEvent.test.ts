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
        const seqs = new Map<string, number>()
        let messages = applyChatEvent([], buildEvent('message.delta', 0, 'Hel'), seqs)

        messages = applyChatEvent(messages, buildEvent('message.delta', 1, 'lo'), seqs)
        messages = applyChatEvent(messages, buildEvent('message.delta', 1, 'lo'), seqs)

        expect(messages).toHaveLength(1)
        expect(messages[0].content).toBe('Hello')
        expect(messages[0].status).toBe('streaming')
    })

    it('replaces the content with the full text on complete', () => {
        const seqs = new Map<string, number>()
        let messages = applyChatEvent([], buildEvent('message.delta', 0, 'Hel'), seqs)

        messages = applyChatEvent(messages, buildEvent('message.complete', 2, 'Hello there'), seqs)

        expect(messages[0].content).toBe('Hello there')
        expect(messages[0].status).toBe('complete')
    })

    it('shows the safe replacement text when blocked', () => {
        const messages = applyChatEvent(
            [],
            buildEvent('message.blocked', 0, 'Safe text'),
            new Map()
        )

        expect(messages[0].content).toBe('Safe text')
        expect(messages[0].status).toBe('blocked')
    })

    it('keeps the suggestions sent with the complete event', () => {
        const seqs = new Map<string, number>()
        const event: ChatSocketEvent = {
            ...buildEvent('message.complete', 1, 'Hi'),
            data: {
                text: 'Hi',
                suggestions: ['Try grounding']
            }
        }

        const messages = applyChatEvent([], event, seqs)

        expect(messages[0].suggestions).toEqual(['Try grounding'])
    })
})
