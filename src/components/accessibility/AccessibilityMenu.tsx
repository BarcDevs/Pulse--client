'use client'

import { useEffect } from 'react'

import { useTranslations } from 'next-intl'

import { Accessibility } from 'lucide-react'

import { AccessibilityMenuPanel } from '@/components/accessibility/AccessibilityMenuPanel'
import { FabButton } from '@/components/shared/buttons/FabButton'
import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from '@/components/ui/popover'

import { applyAccessibilitySettings } from '@/lib/accessibility/applyAccessibilitySettings'

import { loadAccessibilitySettings } from '@/utils/accessibilityStorage'

import { accessibilityLocales } from '@/locales/accessibilityLocales'

export const AccessibilityMenu = () => {
    const t = useTranslations()

    useEffect(() => {
        applyAccessibilitySettings(document.documentElement, loadAccessibilitySettings())
    }, [])

    return (
        <Popover>
            <PopoverTrigger asChild>
                <FabButton
                    type={'button'}
                    aria-label={t(accessibilityLocales.menu.open)}
                    className={'bottom-40 print:hidden lg:bottom-24'}
                >
                    <Accessibility
                        aria-hidden={'true'}
                        className={'size-6'}
                    />
                </FabButton>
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
