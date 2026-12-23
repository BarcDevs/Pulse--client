'use client'

import { useTranslations } from 'next-intl'

import { WhatsNewEntry } from '@/components/changelog/WhatsNewEntry'
import { BaseDialog } from '@/components/shared/BaseDialog'
import { Button } from '@/components/shared/buttons/Button'

import { useWhatsNew } from '@/hooks/queries/useWhatsNew'

import { changelogLocales } from '@/locales/changelogLocales'

// Shown once per new version with changes users can see; see useWhatsNew
export const WhatsNewDialog = () => {
    const t = useTranslations()
    const {
        entries,
        isOpen,
        dismiss
    } = useWhatsNew()

    return (
        <BaseDialog
            open={isOpen}
            onOpenChangeAction={dismiss}
            title={t(changelogLocales.whatsNew.title)}
            className={'max-w-sm'}
        >
            <div className={'grid max-h-[60vh] gap-4 overflow-y-auto'}>
                {entries.map((entry) => (
                    <WhatsNewEntry
                        key={entry.version}
                        entry={entry}
                    />
                ))}
            </div>
            <Button
                type={'button'}
                className={'w-full'}
                onClick={dismiss}
                data-testid={'whats-new-close'}
            >
                {t(changelogLocales.whatsNew.close)}
            </Button>
        </BaseDialog>
    )
}
