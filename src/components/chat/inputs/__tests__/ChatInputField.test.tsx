import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'

import chatFormConfig from '@/config/schema/chatForm'

import { chatLocales } from '@/locales/chatLocales'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

import { ChatInputField } from '../ChatInputField'

const { maxLength, warnThreshold } = chatFormConfig.message

const renderField = (value: string) => render(
    <ChatInputField
        value={value}
        onChange={vi.fn()}
        onSend={vi.fn()}
        onKeyDown={vi.fn()}
    />
)

describe('ChatInputField limit', () => {
    it('keeps the numbers in left-to-right order', () => {
        renderField('')

        expect(
            screen.getByText(chatLocales.characterCount).getAttribute('dir')
        ).toBe('ltr')
    })

    it('limits the input to the configured length', () => {
        renderField('')

        expect(
            screen.getByRole('textbox').getAttribute('maxlength')
        ).toBe(String(maxLength))
    })

    it('always shows the character counter, muted at first', () => {
        renderField('a')

        const counter = screen.getByText(chatLocales.characterCount).closest('p')

        expect(counter?.className).toContain('text-muted-foreground')
    })

    it('turns the counter to a warning near the limit', () => {
        renderField('a'.repeat(Math.ceil(maxLength * warnThreshold)))

        expect(
            screen.getByText(chatLocales.characterCount).closest('p')?.className
        ).toContain('text-destructive')
    })

    it('says the limit is reached at the limit', () => {
        renderField('a'.repeat(maxLength))

        expect(
            screen.getByText(new RegExp(chatLocales.limitReached))
        ).toBeTruthy()
    })
})
