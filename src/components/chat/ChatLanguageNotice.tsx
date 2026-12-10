'use client'

import {
    useLocale,
    useTranslations
} from 'next-intl'

import type { ChatConversation } from '@/types/chat'

import { Button } from '@/components/shared/buttons/Button'

import { useContinueChatConversation } from '@/hooks/mutations/useContinueChatConversation'

import { chatLocales } from '@/locales/chatLocales'

type ChatLanguageNoticeProps = {
    conversation: ChatConversation | undefined
    onContinuedAction: (id: string) => void
}

// Shown when the interface language is no longer the one the chat started in
export const ChatLanguageNotice = ({
    conversation,
    onContinuedAction
}: ChatLanguageNoticeProps) => {
    const t = useTranslations()
    const uiLocale = useLocale().startsWith('he') ? 'he' : 'en'
    const continueChat = useContinueChatConversation()

    if (!conversation?.locale || conversation.locale === uiLocale)
        return null

    return (
        <div className={'px-4 pt-2 text-center text-sm text-muted-foreground'}>
            <span>{t(chatLocales.languageNotice.text)}</span>
            <Button
                variant={'ghost'}
                size={'xs'}
                disabled={continueChat.isPending}
                onClick={() => continueChat.mutate({
                    id: conversation.id,
                    locale: uiLocale
                }, { onSuccess: (created) => onContinuedAction(created.id) })}
            >
                {t(chatLocales.languageNotice.continue)}
            </Button>
            {continueChat.isError && (
                <p
                    role={'alert'}
                    className={'text-destructive'}
                >
                    {t(chatLocales.errors.generic)}
                </p>
            )}
        </div>
    )
}
