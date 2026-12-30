'use client'

import { useTranslations } from 'next-intl'

import { Accessibility } from 'lucide-react'

import { AccessibilityMenuPanel } from '@/components/accessibility/AccessibilityMenuPanel'
import { IconButton } from '@/components/shared/buttons/IconButton'
import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from '@/components/ui/popover'

import { accessibilityLocales } from '@/locales/accessibilityLocales'

export const AccessibilityMenu = () => {
    const t = useTranslations()

    return (
        <Popover>
            <PopoverTrigger asChild>
                <IconButton
                    type={'button'}
                    aria-label={t(accessibilityLocales.menu.open)}
                    className={'size-11 shrink-0 print:hidden'}
                >
                    <Accessibility
                        aria-hidden={'true'}
                        className={'size-6'}
                    />
                </IconButton>
            </PopoverTrigger>
            <PopoverContent
                align={'end'}
                className={'w-72'}
            >
                <p className={'mb-4 text-sm font-semibold'}>
                    {t(accessibilityLocales.menu.title)}
                </p>
                <AccessibilityMenuPanel/>
            </PopoverContent>
        </Popover>
    )
}
