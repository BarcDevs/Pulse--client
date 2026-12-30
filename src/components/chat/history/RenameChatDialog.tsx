'use client'

import { FormEvent, useState } from 'react'

import { useTranslations } from 'next-intl'

import { BaseDialog } from '@/components/shared/BaseDialog'
import { Button } from '@/components/shared/buttons/Button'
import { Input } from '@/components/shared/inputs/Input'

import { isTermsRequiredError } from '@/lib/errors'

import chatFormConfig from '@/config/schema/chatForm'

import { chatLocales } from '@/locales/chatLocales'

type RenameChatDialogProps = {
    initialTitle: string
    onCloseAction: () => void
    onRenameAction: (title: string) => Promise<void>
}

// Mounted only while renaming, so the field always starts from the current name
export const RenameChatDialog = ({
    initialTitle,
    onCloseAction,
    onRenameAction
}: RenameChatDialogProps) => {
    const t = useTranslations()
    const [title, setTitle] = useState(initialTitle)
    const [isSaving, setIsSaving] = useState(false)
    const [hasError, setHasError] = useState(false)
    const trimmed = title.trim()

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()

        if (!trimmed || isSaving)
            return

        setIsSaving(true)
        setHasError(false)

        try {
            await onRenameAction(trimmed)
            onCloseAction()
        } catch (error) {
            // A terms refusal is explained by the global notice
            setHasError(!isTermsRequiredError(error))
            setIsSaving(false)
        }
    }

    return (
        <BaseDialog
            open
            onOpenChangeAction={(isOpen) => {
                if (!isOpen)
                    onCloseAction()
            }}
            title={t(chatLocales.sidebar.renameTitle)}
            className={'max-w-sm'}
        >
            <form
                onSubmit={handleSubmit}
                className={'space-y-4'}
            >
                <Input
                    value={title}
                    maxLength={chatFormConfig.title.maxLength}
                    aria-label={t(chatLocales.sidebar.renameTitle)}
                    onChange={(event) => setTitle(event.target.value)}
                />
                {hasError && (
                    <p
                        role={'alert'}
                        className={'text-sm text-destructive'}
                    >
                        {t(chatLocales.errors.generic)}
                    </p>
                )}
                <div className={'flex justify-end gap-2'}>
                    <Button
                        type={'button'}
                        variant={'secondary'}
                        onClick={onCloseAction}
                    >
                        {t(chatLocales.sidebar.renameCancel)}
                    </Button>
                    <Button
                        type={'submit'}
                        disabled={!trimmed || isSaving}
                    >
                        {t(chatLocales.sidebar.renameConfirm)}
                    </Button>
                </div>
            </form>
        </BaseDialog>
    )
}
