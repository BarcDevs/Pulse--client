'use client'

import {
    ChangeEvent,
    useRef
} from 'react'

import { useTranslations } from 'next-intl'

import { Plus } from 'lucide-react'

import { IconButton } from '@/components/shared/buttons/IconButton'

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
            <IconButton
                type={'button'}
                outlined
                round
                size={'md'}
                aria-label={t(chatLocales.attach.label)}
                onClick={() => inputRef.current?.click()}
            >
                <Plus className={'size-4'}/>
            </IconButton>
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
