'use client'

import { useTranslations } from 'next-intl'

import {
    Dumbbell,
    Leaf,
    Moon
} from 'lucide-react'

import { ChipButton } from '@/components/shared/buttons/ChipButton'

import { chatLocales } from '@/locales/chatLocales'

const SUGGESTION_ICONS = [Moon, Dumbbell, Leaf]

type ChatSuggestionsPanelProps = {
    onSuggestionClick: (suggestion: string) => void
}

export const ChatSuggestionsPanel = ({
    onSuggestionClick
}: ChatSuggestionsPanelProps) => {
    const t = useTranslations()

    const suggestions = t.raw(
        chatLocales.messages.suggestions
    ) as string[]

    return (
        <div className={'mb-3'}>
            <p className={'mb-2 label-uppercase text-muted-foreground'}>
                {t(chatLocales.suggestedForYou)}
            </p>
            <div className={'flex--wrap gap-2'}>
                {suggestions.map(
                    (suggestion, index) => {
                        const Icon = SUGGESTION_ICONS[index]

                        return (
                            <ChipButton
                                key={suggestion}
                                size={'md'}
                                className={'inline-flex items-center gap-2'}
                                onClick={() =>
                                    onSuggestionClick(suggestion)
                                }
                            >
                                {Icon && <Icon className={'size-3.5'}/>}
                                {suggestion}
                            </ChipButton>
                        )
                    }
                )}
            </div>
        </div>
    )
}
