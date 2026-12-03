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

import { MessageBubble } from '../MessageBubble'

describe('MessageBubble fallback note', () => {
    it('tells the user when the fallback model answered', () => {
        render(
            <MessageBubble
                role={'assistant'}
                content={'Hi'}
                timestamp={'10:00'}
                fallbackUsed
            />
        )

        expect(screen.getByRole('note').textContent)
            .toContain(chatLocales.messages.fallbackNote)
    })

    it('shows no note for a normal reply', () => {
        render(
            <MessageBubble
                role={'assistant'}
                content={'Hi'}
                timestamp={'10:00'}
            />
        )

        expect(screen.queryByRole('note')).toBeNull()
    })
})
