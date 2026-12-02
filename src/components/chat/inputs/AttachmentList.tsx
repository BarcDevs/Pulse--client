'use client'

import { useTranslations } from 'next-intl'

import { X } from 'lucide-react'

import { IconButton } from '@/components/shared/buttons/IconButton'

import { chatLocales } from '@/locales/chatLocales'

type AttachmentListProps = {
    files: File[]
    onRemove: (index: number) => void
}

export const AttachmentList = ({
    files,
    onRemove
}: AttachmentListProps) => {
    const t = useTranslations()

    return (
        <ul className={'mb-3 flex flex-wrap gap-2'}>
            {files.map((file, index) => (
                <li
                    key={`${file.name}-${file.size}-${index}`}
                    className={'flex items-center gap-1 rounded-full border border-border bg-card py-1 ps-3 pe-1 text-xs text-foreground'}
                >
                    <span className={'max-w-40 truncate'}>
                        {file.name}
                    </span>
                    <IconButton
                        type={'button'}
                        size={'xs'}
                        round
                        aria-label={t(
                            chatLocales.attach.remove,
                            { name: file.name }
                        )}
                        onClick={() => onRemove(index)}
                    >
                        <X className={'size-3'}/>
                    </IconButton>
                </li>
            ))}
        </ul>
    )
}
