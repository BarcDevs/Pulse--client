'use client'

import { useTranslations } from 'next-intl'

import { cn } from '@/lib/utils'

import { stripHtmlTags } from '@/utils/postBodyText'

import config from '@/config/schema/postForm'

import { communityLocales } from '@/locales/communityLocales'

type PostBodyCounterProps = {
    value: string
}

export const PostBodyCounter = ({
    value
}: PostBodyCounterProps) => {
    const t = useTranslations()
    const left = config.body.maxLength - stripHtmlTags(value ?? '').length
    const isOver = left < 0

    return (
        <p className={cn(
            'text-xs text-end',
            isOver
                ? 'text-destructive'
                : 'text-muted-foreground'
        )}>
            {t(
                isOver
                    ? communityLocales.postForm.charactersOver
                    : communityLocales.postForm.charactersLeft,
                { count: Math.abs(left) }
            )}
        </p>
    )
}
