'use client'

import { useTranslations } from 'next-intl'

import { ChatBubble } from '@/components/shared/chat/ChatBubble'
import { ChatMessageShell } from '@/components/shared/chat/ChatMessageShell'

import { chatLocales } from '@/locales/chatLocales'

import { MessageAvatar } from './MessageAvatar'

const DOT_DELAYS_MS = [0, 160, 320]

export const TypingIndicator = () => {
    const t = useTranslations()

    return (
        <ChatMessageShell
            speaker={'assistant'}
            avatar={<MessageAvatar role={'assistant'}/>}
            role={'status'}
            aria-label={t(chatLocales.messages.typing)}
        >
            <ChatBubble
                speaker={'assistant'}
                className={'flex min-h-9 items-center gap-1 rounded-2xl rounded-se-2xl'}
            >
                {DOT_DELAYS_MS.map((delay) => (
                    <span
                        key={delay}
                        aria-hidden={'true'}
                        className={'size-2 animate-typing-dot rounded-full bg-muted-foreground'}
                        style={{ animationDelay: `${delay}ms` }}
                    />
                ))}
            </ChatBubble>
        </ChatMessageShell>
    )
}
