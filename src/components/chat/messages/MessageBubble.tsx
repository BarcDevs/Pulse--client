'use client'

import { useTranslations } from 'next-intl'

import { ChatBubble } from '@/components/shared/chat/ChatBubble'
import { MessageFooter } from '@/components/ui/message'

import { chatLocales } from '@/locales/chatLocales'

type MessageBubbleProps = {
    role: 'user' | 'assistant'
    content: string
    timestamp: string
}

export const MessageBubble = ({
    role,
    content,
    timestamp
}: MessageBubbleProps) => {
    const t = useTranslations()

    return (
        <>
            <ChatBubble speaker={role}>
                {content}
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
