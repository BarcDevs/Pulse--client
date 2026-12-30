'use client'

import { useTranslations } from 'next-intl'

import type { ClassName } from '@/types/react'

import { RichText } from '@/components/shared/content/RichText'

import { cn } from '@/lib/utils'

type LegalNoticeProps = {
    textKey: string
    className?: ClassName
}

export const LegalNotice = ({
    textKey,
    className
}: LegalNoticeProps) => {
    const t = useTranslations()

    return (
        <p className={cn('text-center text-xs text-muted-foreground', className)}>
            <RichText
                text={t.raw(textKey)}
                openInNewTab
            />
        </p>
    )
}
