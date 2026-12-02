'use client'

import {
    ChangeEvent,
    useRef
} from 'react'

import { useTranslations } from 'next-intl'

import { Paperclip, Plus } from 'lucide-react'

import { IconButton } from '@/components/shared/buttons/IconButton'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

import { CHAT_ATTACHMENT_ACCEPT } from '@/constants/chat'

import { chatLocales } from '@/locales/chatLocales'

type AttachButtonProps = {
    onFilesSelected: (files: File[]) => void
}

export const AttachButton = ({
    onFilesSelected
}: AttachButtonProps) => {
    const t = useTranslations()
    const inputRef = useRef<HTMLInputElement>(null)

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        onFilesSelected(Array.from(e.target.files ?? []))
        e.target.value = ''
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <IconButton
                        type={'button'}
                        outlined
                        round
                        size={'md'}
                        className={'mb-0.5'}
                        aria-label={t(chatLocales.attach.label)}
                    >
                        <Plus className={'size-4'}/>
                    </IconButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                    side={'top'}
                    align={'start'}
                >
                    <DropdownMenuItem onSelect={() => inputRef.current?.click()}>
                        <Paperclip className={'size-4'}/>
                        {t(chatLocales.attach.label)}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <input
                ref={inputRef}
                type={'file'}
                multiple
                hidden
                accept={CHAT_ATTACHMENT_ACCEPT}
                onChange={handleChange}
            />
        </>
    )
}
