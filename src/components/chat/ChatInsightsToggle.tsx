'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'

import { chatLocales } from '@/locales/chatLocales'

import { RecentInsightsCard } from './cards/RecentInsightsCard'

export const ChatInsightsToggle = () => {
    const t = useTranslations()
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className={'border-t border-border p-3'}>
            <button
                type={'button'}
                aria-expanded={isOpen}
                onClick={() => setIsOpen((previous) => !previous)}
                className={'flex w-full items-center justify-between rounded-lg border border-border bg-surface-page px-2.5 py-2 text-sm font-semibold text-foreground'}
            >
                <span>{t(chatLocales.sidebar.insightsTitle)}</span>
                <ChevronRight className={cn(
                    'size-3 text-muted-foreground transition-transform rtl:rotate-180',
                    isOpen && 'rotate-90 rtl:rotate-90'
                )}/>
            </button>
            {isOpen && (
                <div className={'mt-2.5 max-h-65 overflow-y-auto'}>
                    <RecentInsightsCard/>
                </div>
            )}
        </div>
    )
}
