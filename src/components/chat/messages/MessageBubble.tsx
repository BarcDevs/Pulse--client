'use client'

import { useTranslations } from 'next-intl'

import { Info } from 'lucide-react'

import { cn } from '@/lib/utils'

import { chatLocales } from '@/locales/chatLocales'

import { MessageSuggestions } from '../suggestions/MessageSuggestions'

type MessageBubbleProps = {
    role: 'user' | 'assistant'
    content: string
    timestamp: string
    suggestions?: string[]
    fallbackUsed?: boolean
    onSuggestionSelect?: (suggestion: string) => void
}

export const MessageBubble = ({
    role,
    content,
    timestamp,
    suggestions,
    fallbackUsed = false,
    onSuggestionSelect
}: MessageBubbleProps) => {
    const t = useTranslations()

    return (
        <div
            className={cn(
                'max-w-[80%] rounded-[14px] px-4 py-3',
                role === 'user'
                    ? 'rounded-ss-[4px] bg-primary text-white'
                    : 'rounded-se-[4px] bg-surface-card text-foreground shadow-sm'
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

            {fallbackUsed && (
                <p
                    role={'note'}
                    className={'mt-2 flex items-start gap-1.5 text-xs text-muted-foreground'}
                >
                    <Info className={'mt-0.5 size-3.5 shrink-0'}/>
                    {t(chatLocales.messages.fallbackNote)}
                </p>
            )}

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
