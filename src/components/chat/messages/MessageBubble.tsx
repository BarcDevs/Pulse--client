'use client'

import { useTranslations } from 'next-intl'

import { cn } from '@/lib/utils'

import { chatLocales } from '@/locales/chatLocales'

import { MessageSuggestions } from '../suggestions/MessageSuggestions'

type MessageBubbleProps = {
    role: 'user' | 'assistant'
    content: string
    timestamp: string
    suggestions?: string[]
    onSuggestionSelect?: (suggestion: string) => void
}

export const MessageBubble = ({
    role,
    content,
    timestamp,
    suggestions,
    onSuggestionSelect
}: MessageBubbleProps) => {
    const t = useTranslations()

    return (
        <div
            className={cn(
                'max-w-[80%] rounded-[14px] px-4 py-3',
                role === 'user'
                    ? 'rounded-se-[4px] bg-primary text-white'
                    : 'rounded-ss-[4px] bg-surface-card text-foreground shadow-sm'
            )}
        >
            <p className={'whitespace-pre-wrap text-sm leading-relaxed'}>
                {content}
            </p>

            {suggestions
                && <MessageSuggestions
                    suggestions={suggestions}
                    onSelect={onSuggestionSelect}
                />
            }

            <p
                className={cn(
                    'mt-2 text-xs uppercase tracking-wide',
                    role === 'user'
                        ? 'text-white/70'
                        : 'text-muted-foreground'
                )}
            >
                {role === 'assistant'
                    ? t(chatLocales.messages.assistantLabel)
                    : t(chatLocales.messages.youLabel)}
                {' • '}
                {timestamp}
            </p>
        </div>
    )
}
