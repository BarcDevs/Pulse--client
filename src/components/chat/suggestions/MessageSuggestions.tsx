import { ChipButton } from '@/components/shared/buttons/ChipButton'

type MessageSuggestionsProps = {
    suggestions: string[]
    onSelect?: (suggestion: string) => void
}

export const MessageSuggestions = ({
    suggestions,
    onSelect
}: MessageSuggestionsProps) => (
    <div className={'mt-3 flex flex-wrap gap-2'}>
        {suggestions.map((suggestion) => (
            <ChipButton
                key={suggestion}
                isSelected
                onClick={() => onSelect?.(suggestion)}
            >
                <bdi>{suggestion}</bdi>
            </ChipButton>
        ))}
    </div>
)
