'use client'

import { useTranslations } from 'next-intl'

import { Info } from 'lucide-react'

import { ChatBubble } from '@/components/shared/chat/ChatBubble'
import { MessageFooter } from '@/components/ui/message'

import { chatLocales } from '@/locales/chatLocales'

type MessageBubbleProps = {
    role: 'user' | 'assistant'
    content: string
    timestamp: string
    fallbackUsed?: boolean
}

export const MessageBubble = ({
    role,
    content,
    timestamp,
    fallbackUsed = false
}: MessageBubbleProps) => {
    const t = useTranslations()

    return (
        <>
            <ChatBubble speaker={role}>
                {content}
                {fallbackUsed && (
                    <p
                        role={'note'}
                        className={'mt-2 flex items-start gap-1.5 text-xs text-muted-foreground'}
                    >
                        <Info className={'mt-0.5 size-3.5 shrink-0'}/>
                        {t(chatLocales.messages.fallbackNote)}
                    </p>
                )}
            </ChatBubble>

            <MessageFooter className={'px-0 uppercase tracking-wide'}>
                {role === 'assistant'
                    ? t(chatLocales.messages.assistantLabel)
                    : t(chatLocales.messages.youLabel)}
                {' • '}
                {timestamp}
            </MessageFooter>
        </>
    )
}
