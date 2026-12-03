'use client'

import { useTranslations } from 'next-intl'

import { chatLocales } from '@/locales/chatLocales'

type ChatInputAlertProps = {
    hasError: boolean
    attachmentsInvalid: boolean
}

export const ChatInputAlert = ({
    hasError,
    attachmentsInvalid
}: ChatInputAlertProps) => {
    const t = useTranslations()

    if (!hasError && !attachmentsInvalid)
        return null

    return (
        <p
            role={'alert'}
            className={'px-4 pb-2 text-center text-sm text-destructive'}
        >
            {t(hasError
                ? chatLocales.errors.generic
                : chatLocales.errors.attachmentInvalid)}
        </p>
    )
}
