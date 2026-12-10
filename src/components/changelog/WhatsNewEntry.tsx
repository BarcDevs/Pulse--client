'use client'

import {
    useLocale,
    useTranslations
} from 'next-intl'

import type { ChangelogEntry } from '@/types/changelog'

import { changelogLocales } from '@/locales/changelogLocales'

type WhatsNewEntryProps = {
    entry: ChangelogEntry
}

export const WhatsNewEntry = ({
    entry
}: WhatsNewEntryProps) => {
    const t = useTranslations()
    const isHebrew = useLocale() === 'he-IL'

    return (
        <section className={'grid gap-2'}>
            <h3 className={'text-sm font-semibold text-muted-foreground'}>
                {t(changelogLocales.whatsNew.version, { version: entry.version })}
            </h3>
            <ul className={'grid list-disc gap-1.5 ps-5 text-sm'}>
                {entry.items.map((item, index) => (
                    <li key={index}>
                        {isHebrew ? item.he : item.en}
                    </li>
                ))}
            </ul>
        </section>
    )
}
