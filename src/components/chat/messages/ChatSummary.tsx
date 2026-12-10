'use client'

import { useTranslations } from 'next-intl'

import { chatLocales } from '@/locales/chatLocales'

type ChatSummaryProps = {
    content: string
}

// What carried over from the previous chat, closed until the user opens it
export const ChatSummary = ({
    content
}: ChatSummaryProps) => {
    const t = useTranslations()

    return (
        <details className={'rounded-xl border border-border bg-surface-card px-4 py-2.5 text-sm'}>
            <summary className={'cursor-pointer text-muted-foreground'}>
                {t(chatLocales.summary.title)}
            </summary>
            <p
                dir={'auto'}
                className={'mt-2 whitespace-pre-line text-foreground'}
            >
                {content}
            </p>
        </details>
    )
}
