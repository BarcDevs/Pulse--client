'use client'

import { useTranslations } from 'next-intl'

import type { KeyboardEvent } from 'react'

import { ChatSendButton } from '@/components/shared/buttons/ChatSendButton'
import {
    InputGroup,
    InputGroupAddon,
    InputGroupTextarea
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
    onKeyDown: (e: KeyboardEvent<HTMLTextAreaElement>) => void
}

// The group is only the row: the field and the buttons keep their own shapes, as in the design
const GROUP_STYLES = 'h-auto items-end gap-2 border-0 shadow-none has-[[data-slot=input-group-control]:focus-visible]:ring-0'
const ADDON_STYLES = 'cursor-default self-end p-0 has-[>button]:ms-0 has-[>button]:me-0'
// A pill that grows with the text; 16px on phones so iOS does not zoom in on focus
const FIELD_STYLES = 'max-h-32 min-h-8 rounded-[20px] border border-input bg-muted px-4 py-1 text-base leading-6 text-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 md:min-h-9 md:py-1.75 md:text-sm md:leading-5'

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
                <InputGroupTextarea
                    id={'chatInput'}
                    rows={1}
                    className={FIELD_STYLES}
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
