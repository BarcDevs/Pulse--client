'use client'

import { useTranslations } from 'next-intl'

import type { KeyboardEvent } from 'react'

import { ChatSendButton } from '@/components/shared/buttons/ChatSendButton'
import { Input } from '@/components/shared/inputs/Input'
import {
    InputGroup,
    InputGroupAddon
} from '@/components/ui/input-group'

import chatFormConfig from '@/config/schema/chatForm'

import { chatLocales } from '@/locales/chatLocales'

import { AttachButton } from './AttachButton'
import { CharacterCounter } from './CharacterCounter'

type ChatInputFieldProps = {
    value: string
    onChange: (value: string) => void
    onAttach?: (files: File[]) => void
    onSend: () => void
    onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void
}

// The group is only the row: the field and the buttons keep their own shapes, as in the design
const GROUP_STYLES = 'h-auto gap-2 border-0 shadow-none has-[[data-slot=input-group-control]:focus-visible]:ring-0 has-[>[data-align=inline-start]]:[&>input]:ps-4 has-[>[data-align=inline-end]]:[&>input]:pe-4'
const ADDON_STYLES = 'cursor-default p-0 has-[>button]:ms-0 has-[>button]:me-0'

export const ChatInputField = ({
    value,
    onChange,
    onAttach,
    onSend,
    onKeyDown
}: ChatInputFieldProps) => {
    const t = useTranslations()

    return (
        <div>
            <InputGroup className={GROUP_STYLES}>
                {onAttach && (
                    <InputGroupAddon className={ADDON_STYLES}>
                        <AttachButton onFilesSelected={onAttach}/>
                    </InputGroupAddon>
                )}
                <Input
                    id={'chatInput'}
                    data-slot={'input-group-control'}
                    type={'text'}
                    variant={'chat'}
                    className={'flex-1'}
                    value={value}
                    maxLength={chatFormConfig.message.maxLength}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    onKeyDown={onKeyDown}
                    placeholder={t(chatLocales.inputPlaceholder)}
                />
                <InputGroupAddon
                    align={'inline-end'}
                    className={ADDON_STYLES}
                >
                    <ChatSendButton
                        className={'size-10'}
                        disabled={!value.trim()}
                        onClick={onSend}
                    />
                </InputGroupAddon>
            </InputGroup>
            <CharacterCounter count={value.length}/>
        </div>
    )
}
