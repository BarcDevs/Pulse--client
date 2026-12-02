'use client'

import { useTranslations } from 'next-intl'

import { Plus } from 'lucide-react'

import { Button } from '@/components/shared/buttons/Button'
import { SidebarHeader } from '@/components/ui/sidebar'

import { chatLocales } from '@/locales/chatLocales'

type ChatHistoryHeaderProps = {
    onNewChatAction: () => void
}

export const ChatHistoryHeader = ({
    onNewChatAction
}: ChatHistoryHeaderProps) => {
    const t = useTranslations()

    return (
        <SidebarHeader className={'border-b border-border p-4'}>
            <Button
                className={'w-full'}
                onClick={onNewChatAction}
            >
                <Plus className={'size-3.5'}/>
                {t(chatLocales.sidebar.newChat)}
            </Button>
        </SidebarHeader>
    )
}
