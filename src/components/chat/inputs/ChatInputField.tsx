'use client'

import { useTranslations } from 'next-intl'

import type { KeyboardEvent } from 'react'

import { ChatSendButton } from '@/components/shared/buttons/ChatSendButton'
import { Input } from '@/components/shared/inputs/Input'

import { cn } from '@/lib/utils'

import chatFormConfig from '@/config/schema/chatForm'

import { chatLocales } from '@/locales/chatLocales'

import { AttachButton } from './AttachButton'

type ChatInputFieldProps = {
    value: string
    onChange: (value: string) => void
    onAttach?: (files: File[]) => void
    onSend: () => void
    onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void
}

export const ChatInputField = ({
    value,
    onChange,
    onAttach,
    onSend,
    onKeyDown
}: ChatInputFieldProps) => {
    const t = useTranslations()
    const { maxLength, warnThreshold } = chatFormConfig.message
    const isAtLimit = value.length >= maxLength
    const isNearLimit = value.length >= maxLength * warnThreshold

    return (
        <div>
        <div className={'flex items-center gap-2'}>
            {onAttach && <AttachButton onFilesSelected={onAttach}/>}
            <Input
                id={'chatInput'}
                type={'text'}
                variant={'chat'}
                className={'flex-1'}
                value={value}
                maxLength={maxLength}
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
            <p
                aria-live={'polite'}
                className={cn(
                    'mt-1.5 text-end text-xs',
                    isNearLimit
                        ? 'font-medium text-destructive'
                        : 'text-muted-foreground'
                )}
            >
                {/* Numbers keep their order in right-to-left text */}
                <span dir={'ltr'}>
                    {t(
                        chatLocales.characterCount,
                        {
                            count: value.length,
                            max: maxLength
                        }
                    )}
                </span>
                {isAtLimit && ` · ${t(chatLocales.limitReached)}`}
            </p>
        </div>
    )
}
