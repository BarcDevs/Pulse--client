'use client'

import { useTranslations } from 'next-intl'

import { X } from 'lucide-react'

import { IconButton } from '@/components/shared/buttons/IconButton'
import {
    Attachment,
    AttachmentActions,
    AttachmentContent,
    AttachmentGroup,
    AttachmentTitle
} from '@/components/ui/attachment'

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
        <AttachmentGroup className={'mb-3 flex-wrap gap-2'}>
            {files.map((file, index) => (
                <Attachment
                    key={`${file.name}-${file.size}-${index}`}
                    size={'xs'}
                    className={'min-w-0'}
                >
                    <AttachmentContent>
                        <AttachmentTitle className={'max-w-40'}>
                            {file.name}
                        </AttachmentTitle>
                    </AttachmentContent>
                    <AttachmentActions className={'pe-1'}>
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
                    </AttachmentActions>
                </Attachment>
            ))}
        </AttachmentGroup>
    )
}
