'use client'

import { useTranslations } from 'next-intl'

import { cn } from '@/lib/utils'

import chatFormConfig from '@/config/schema/chatForm'

import { chatLocales } from '@/locales/chatLocales'

type CharacterCounterProps = {
    count: number
}

export const CharacterCounter = ({
    count
}: CharacterCounterProps) => {
    const t = useTranslations()
    const { maxLength, warnThreshold } = chatFormConfig.message
    const isAtLimit = count >= maxLength
    const isNearLimit = count >= maxLength * warnThreshold

    return (
        <p
            aria-live={'polite'}
            className={cn(
                'mt-1.5 text-end text-xs',
                isNearLimit
                    ? 'font-medium text-destructive'
                    : 'text-muted-foreground'
            )}
        >
            {/* Numbers keep their order in right-to-left text */}
            <span dir={'ltr'}>
                {t(
                    chatLocales.characterCount,
                    {
                        count,
                        max: maxLength
                    }
                )}
            </span>
            {isAtLimit && ` · ${t(chatLocales.limitReached)}`}
        </p>
    )
}
