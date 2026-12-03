'use client'

import { useState } from 'react'

import { useLocale, useTranslations } from 'next-intl'

import { Plus } from 'lucide-react'

import type { ChatConversation } from '@/types/chat'

import { Button } from '@/components/shared/buttons/Button'
import { ChatEmpty } from '@/components/shared/chat/ChatEmpty'
import { ConfirmationDialog } from '@/components/shared/ConfirmationDialog'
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
import { RenameChatDialog } from './RenameChatDialog'

type ChatHistoryListProps = {
    conversations: ChatConversation[]
    isLoading: boolean
    activeConversationId: string | null
    onNewChatAction: () => void
    onOpenChatAction: (id: string) => void
    onDeleteChatAction: (id: string) => Promise<void>
    onRenameChatAction: (id: string, title: string) => Promise<void>
}

// The history shown in the desktop panel and in the phone/tablet drawer
export const ChatHistoryList = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction,
    onDeleteChatAction,
    onRenameChatAction
}: ChatHistoryListProps) => {
    const t = useTranslations()
    const locale = useLocale()
    const isEmpty = !isLoading && conversations.length === 0
    const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
    const [renaming, setRenaming] = useState<ChatConversation | null>(null)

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
                                deleteLabel={t(chatLocales.sidebar.deleteChat)}
                                onOpenAction={() => onOpenChatAction(conversation.id)}
                                onDeleteAction={() => setPendingDeleteId(conversation.id)}
                                renameLabel={t(chatLocales.sidebar.renameChat)}
                                onRenameAction={() => setRenaming(conversation)}
                            />
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroup>
            {renaming && (
                <RenameChatDialog
                    initialTitle={renaming.title}
                    onCloseAction={() => setRenaming(null)}
                    onRenameAction={(title) => onRenameChatAction(renaming.id, title)}
                />
            )}
            <ConfirmationDialog
                open={pendingDeleteId !== null}
                onOpenChangeAction={(isOpen) => {
                    if (!isOpen)
                        setPendingDeleteId(null)
                }}
                title={t(chatLocales.sidebar.deleteTitle)}
                description={t(chatLocales.sidebar.deleteDescription)}
                label={t(chatLocales.sidebar.deleteConfirm)}
                cancelLabel={t(chatLocales.sidebar.deleteCancel)}
                onConfirmAction={async () => {
                    if (pendingDeleteId)
                        await onDeleteChatAction(pendingDeleteId)
                }}
            />
        </SidebarContent>
    )
}
