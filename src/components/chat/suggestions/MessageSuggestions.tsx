import { ChipButton } from '@/components/shared/buttons/ChipButton'

type MessageSuggestionsProps = {
    suggestions: string[]
    onSelect?: (suggestion: string) => void
}

export const MessageSuggestions = ({
    suggestions,
    onSelect
}: MessageSuggestionsProps) => (
    // Under Spark's bubble, clear of the avatar
    <div className={'me-12 flex flex-wrap justify-end gap-2'}>
        {suggestions.map((suggestion) => (
            <ChipButton
                key={suggestion}
                isSelected
                onClick={() => onSelect?.(suggestion)}
            >
                {suggestion}
            </ChipButton>
        ))}
    </div>
)
