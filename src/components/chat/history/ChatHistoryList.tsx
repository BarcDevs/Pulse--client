'use client'

import { useLocale, useTranslations } from 'next-intl'

import { Plus } from 'lucide-react'

import type { ChatConversation } from '@/types/chat'

import { Button } from '@/components/shared/buttons/Button'
import { ChatEmpty } from '@/components/shared/chat/ChatEmpty'
import {
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem
} from '@/components/ui/sidebar'

import { formatChatDate } from '@/lib/chat/formatChatDate'

import { chatLocales } from '@/locales/chatLocales'

import { ChatHistoryItem } from './ChatHistoryItem'

type ChatHistoryListProps = {
    conversations: ChatConversation[]
    isLoading: boolean
    activeConversationId: string | null
    onNewChatAction: () => void
    onOpenChatAction: (id: string) => void
}

// The history shown in the desktop panel and in the phone/tablet drawer
export const ChatHistoryList = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction
}: ChatHistoryListProps) => {
    const t = useTranslations()
    const locale = useLocale()
    const isEmpty = !isLoading && conversations.length === 0

    return (
        <SidebarContent className={'px-2.5 py-3.5'}>
            <SidebarGroup className={'p-0'}>
                <SidebarGroupLabel className={'label-uppercase h-auto px-2 pb-2 text-muted-foreground'}>
                    {t(chatLocales.sidebar.historyTitle)}
                </SidebarGroupLabel>
                {isEmpty && (
                    <ChatEmpty
                        size={'compact'}
                        title={t(chatLocales.sidebar.historyEmptyTitle)}
                        text={t(chatLocales.sidebar.historyEmptyText)}
                    >
                        <Button
                            variant={'secondary'}
                            size={'sm'}
                            onClick={onNewChatAction}
                        >
                            <Plus className={'size-3.5'}/>
                            {t(chatLocales.sidebar.newChat)}
                        </Button>
                    </ChatEmpty>
                )}
                <SidebarMenu className={'gap-0.5'}>
                    {conversations.map((conversation) => (
                        <SidebarMenuItem key={conversation.id}>
                            <ChatHistoryItem
                                title={conversation.title || t(chatLocales.sidebar.untitled)}
                                date={formatChatDate(conversation.updatedAt, locale)}
                                isActive={conversation.id === activeConversationId}
                                onOpenAction={() => onOpenChatAction(conversation.id)}
                            />
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroup>
        </SidebarContent>
    )
}
