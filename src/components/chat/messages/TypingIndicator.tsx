'use client'

import { useTranslations } from 'next-intl'

import { chatLocales } from '@/locales/chatLocales'

import { MessageAvatar } from './MessageAvatar'

const DOT_DELAYS_MS = [0, 160, 320]

export const TypingIndicator = () => {
    const t = useTranslations()

    return (
        <div
            role={'status'}
            aria-label={t(chatLocales.messages.typing)}
            className={'flex flex-row-reverse gap-3'}
        >
            <MessageAvatar role={'assistant'}/>

            <div
                className={'flex items-center gap-1 rounded-2xl bg-surface-card px-4 py-3 shadow-sm'}
            >
                {DOT_DELAYS_MS.map((delay) => (
                    <span
                        key={delay}
                        aria-hidden={'true'}
                        className={'size-2 animate-typing-dot rounded-full bg-muted-foreground'}
                        style={{ animationDelay: `${delay}ms` }}
                    />
                ))}
            </div>
        </div>
    )
}
