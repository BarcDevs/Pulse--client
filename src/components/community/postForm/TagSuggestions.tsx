'use client'

import { ChipButton } from '@/components/shared/buttons/ChipButton'

import { getTagName } from '@/utils/tag'

type TagSuggestionsProps = {
    label: string
    tags: Parameters<typeof getTagName>[0][]
    lang: Parameters<typeof getTagName>[1]
    onSelectAction: (slug: string) => void
}

export const TagSuggestions = ({
    label,
    tags,
    lang,
    onSelectAction
}: TagSuggestionsProps) => (
    <div>
        <p className={'text-xs text-muted-foreground mb-1.5'}>
            {label}
        </p>
        <div className={'flex flex-wrap gap-1.5'}>
            {tags.map(tag => (
                <ChipButton
                    key={tag.slug}
                    type={'button'}
                    onClick={() => onSelectAction(tag.slug)}
                >
                    {`+ ${getTagName(tag, lang)}`}
                </ChipButton>
            ))}
        </div>
    </div>
)
