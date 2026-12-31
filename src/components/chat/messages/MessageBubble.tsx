'use client'

import { useTranslations } from 'next-intl'

import { Info } from 'lucide-react'

import { ChatBubble } from '@/components/shared/chat/ChatBubble'
import { MessageFooter } from '@/components/ui/message'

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
        <ChatBubble speaker={role}>
            {/* The text keeps its own direction, whatever the interface language is */}
            <p
                dir={'auto'}
                className={'whitespace-pre-wrap'}
            >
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

            <MessageFooter
                className={cn(
                    'mt-2 block px-0 font-normal uppercase tracking-wide',
                    role === 'user'
                        ? 'text-on-fill/70 dark:text-on-fill/80'
                        : 'text-muted-foreground'
                )}
            >
                {role === 'assistant'
                    ? t(chatLocales.messages.assistantLabel)
                    : t(chatLocales.messages.youLabel)}
                {' • '}
                {timestamp}
            </MessageFooter>
        </ChatBubble>
    )
}
