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

const chips = [
    'How can I improve my sleep?',
    'Suggest a 5-minute stretching routine',
    'Recovery-friendly meal ideas'
]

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

    it('sends the suggestion text when a chip is clicked', () => {
        const onClick = vi.fn()

        render(<ChatSuggestionsPanel onSuggestionClick={onClick}/>)
        fireEvent.click(screen.getByRole('button', { name: chips[1] }))

        expect(onClick).toHaveBeenCalledWith(chips[1])
    })
})
