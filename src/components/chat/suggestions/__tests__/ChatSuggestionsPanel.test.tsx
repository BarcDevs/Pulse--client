import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'

const chips = ['Try a grounding exercise', 'Improve your sleep environment']

vi.mock('next-intl', () => ({
    useTranslations: () => Object.assign(
        (key: string) => key,
        { raw: () => chips }
    )
}))

import { ChatSuggestionsPanel } from '../ChatSuggestionsPanel'

describe('ChatSuggestionsPanel', () => {
    it('renders each full suggestion, not single characters', () => {
        render(<ChatSuggestionsPanel onSuggestionClick={vi.fn()}/>)

        chips.forEach((chip) => {
            expect(screen.getByRole('button', { name: chip })).toBeTruthy()
        })
    })
})
