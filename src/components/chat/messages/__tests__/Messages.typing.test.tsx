import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'

import { chatLocales } from '@/locales/chatLocales'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('next/image', () => ({
    default: () => null
}))

vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: null })
}))

import { ChatMessages } from '../Messages'

const messages = [
    {
        id: '1',
        role: 'user' as const,
        content: 'hello',
        timestamp: '10:00'
    }
]

describe('ChatMessages typing indicator', () => {
    it('shows the indicator while a reply is awaited', () => {
        render(<ChatMessages messages={messages} isTyping/>)

        expect(
            screen.getByRole('status', {
                name: chatLocales.messages.typing
            })
        ).toBeTruthy()
    })

    it('hides the indicator by default', () => {
        render(<ChatMessages messages={messages}/>)

        expect(screen.queryByRole('status')).toBeNull()
    })

    it('puts the user at the start side and Spark at the end side', () => {
        render(
            <ChatMessages
                messages={[
                    ...messages,
                    {
                        id: '2',
                        role: 'assistant' as const,
                        content: 'hi there',
                        timestamp: '10:01'
                    }
                ]}
            />
        )

        const alignOf = (text: string) => screen
            .getByText(text)
            .closest('[data-slot="message"]')
            ?.getAttribute('data-align')

        expect(alignOf('hello')).toBe('start')
        expect(alignOf('hi there')).toBe('end')
    })

    it('passes the fallback note through to the bubble', () => {
        render(
            <ChatMessages
                messages={[
                    {
                        id: 'f',
                        role: 'assistant' as const,
                        content: 'from the fallback',
                        timestamp: '10:00',
                        fallbackUsed: true
                    }
                ]}
            />
        )

        expect(screen.getByRole('note').textContent)
            .toContain(chatLocales.messages.fallbackNote)
    })

    it('shows quick-reply chips only under the last message', () => {
        render(
            <ChatMessages
                messages={[
                    {
                        id: 'a',
                        role: 'assistant' as const,
                        content: 'first',
                        timestamp: '10:00',
                        suggestions: ['Old chip']
                    },
                    {
                        id: 'b',
                        role: 'assistant' as const,
                        content: 'second',
                        timestamp: '10:01',
                        suggestions: ['New chip']
                    }
                ]}
            />
        )

        expect(screen.queryByText('Old chip')).toBeNull()
        expect(screen.getByText('New chip')).toBeTruthy()
    })
})
