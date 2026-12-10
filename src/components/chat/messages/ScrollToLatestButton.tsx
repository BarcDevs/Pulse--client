'use client'

import { useTranslations } from 'next-intl'

import { ArrowDown } from 'lucide-react'

import { IconButton } from '@/components/shared/buttons/IconButton'
import { MessageScrollerButton } from '@/components/ui/message-scroller'

import { chatLocales } from '@/locales/chatLocales'

// Appears when the reader has scrolled up
export const ScrollToLatestButton = () => {
    const t = useTranslations()

    return (
        <MessageScrollerButton
            render={
                <IconButton
                    outlined
                    round
                    tone={'primary'}
                    aria-label={t(chatLocales.scrollToLatest)}
                    className={'shadow-md'}
                />
            }
        >
            <ArrowDown className={'size-4'}/>
        </MessageScrollerButton>
    )
}
