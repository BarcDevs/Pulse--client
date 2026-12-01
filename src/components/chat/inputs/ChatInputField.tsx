'use client'

import { useTranslations } from 'next-intl'

import type { KeyboardEvent } from 'react'

import { ChatSendButton } from '@/components/shared/buttons/ChatSendButton'
import { Input } from '@/components/shared/inputs/Input'

import { chatLocales } from '@/locales/chatLocales'

type ChatInputFieldProps = {
    value: string
    onChange: (value: string) => void
    onSend: () => void
    onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void
}

export const ChatInputField = ({
    value,
    onChange,
    onSend,
    onKeyDown
}: ChatInputFieldProps) => {
    const t = useTranslations()

    return (
        <div className={'flex items-center gap-2'}>
            <Input
                id={'chatInput'}
                type={'text'}
                variant={'chat'}
                className={'flex-1'}
                value={value}
                onChange={(e) =>
                    onChange(e.target.value)
                }
                onKeyDown={onKeyDown}
                placeholder={t(chatLocales.inputPlaceholder)}
            />
            <ChatSendButton
                className={'size-10'}
                disabled={!value.trim()}
                onClick={onSend}
            />
        </div>
    )
}
