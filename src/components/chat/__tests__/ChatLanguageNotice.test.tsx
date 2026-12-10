import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    fireEvent,
    render,
    screen
} from '@testing-library/react'

import { chatLocales } from '@/locales/chatLocales'

const mutate = vi.fn()

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key,
    useLocale: () => 'en-US'
}))

vi.mock('@/hooks/mutations/useContinueChatConversation', () => ({
    useContinueChatConversation: () => ({
        mutate,
        isPending: false,
        isError: false
    })
}))

import { ChatLanguageNotice } from '../ChatLanguageNotice'

const conversation = {
    id: 'c1',
    title: 'First',
    updatedAt: '2026-12-02T10:00:00.000Z'
}

describe('ChatLanguageNotice', () => {
    it('offers to continue in the interface language when the chat started in another', () => {
        render(
            <ChatLanguageNotice
                conversation={{
                    ...conversation,
                    locale: 'he'
                }}
                onContinuedAction={vi.fn()}
            />
        )

        fireEvent.click(screen.getByText(chatLocales.languageNotice.continue))

        expect(mutate.mock.calls[0][0]).toEqual({
            id: 'c1',
            locale: 'en'
        })
    })

    it('stays hidden when the languages match or the chat has none', () => {
        const { container } = render(
            <>
                <ChatLanguageNotice
                    conversation={{
                        ...conversation,
                        locale: 'en'
                    }}
                    onContinuedAction={vi.fn()}
                />
                <ChatLanguageNotice
                    conversation={conversation}
                    onContinuedAction={vi.fn()}
                />
            </>
        )

        expect(container.textContent).toBe('')
    })
})
