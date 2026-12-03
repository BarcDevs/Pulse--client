'use client'

import { useState } from 'react'

import { useLocale, useTranslations } from 'next-intl'

import { Plus } from 'lucide-react'

import type { ChatConversation } from '@/types/chat'

import { Button } from '@/components/shared/buttons/Button'
import { ConfirmationDialog } from '@/components/shared/ConfirmationDialog'

import { formatChatDate } from '@/lib/chat/formatChatDate'

import { chatLocales } from '@/locales/chatLocales'

import { ChatHistoryItem } from './ChatHistoryItem'

type ChatHistoryListProps = {
    conversations: ChatConversation[]
    isLoading: boolean
    activeConversationId: string | null
    onNewChatAction: () => void
    onOpenChatAction: (id: string) => void
    onDeleteChatAction: (id: string) => Promise<void>
}

// The history shown in the desktop panel and in the phone/tablet drawer
export const ChatHistoryList = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction,
    onDeleteChatAction
}: ChatHistoryListProps) => {
    const t = useTranslations()
    const locale = useLocale()
    const isEmpty = !isLoading && conversations.length === 0
    const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)

    return (
        <div className={'flex-1 overflow-y-auto px-2.5 py-3.5'}>
            <p className={'label-uppercase px-2 pb-2 text-muted-foreground'}>
                {t(chatLocales.sidebar.historyTitle)}
            </p>
            {isEmpty && (
                <div className={'flex flex-col items-center gap-3 px-2 py-6 text-center'}>
                    <p className={'text-sm font-medium text-foreground'}>
                        {t(chatLocales.sidebar.historyEmptyTitle)}
                    </p>
                    <p className={'text-xs text-muted-foreground'}>
                        {t(chatLocales.sidebar.historyEmptyText)}
                    </p>
                    <Button
                        variant={'secondary'}
                        size={'sm'}
                        onClick={onNewChatAction}
                    >
                        <Plus className={'size-3.5'}/>
                        {t(chatLocales.sidebar.newChat)}
                    </Button>
                </div>
            )}
            {conversations.map((conversation) => (
                <ChatHistoryItem
                    key={conversation.id}
                    title={conversation.title || t(chatLocales.sidebar.untitled)}
                    date={formatChatDate(conversation.updatedAt, locale)}
                    isActive={conversation.id === activeConversationId}
                    deleteLabel={t(chatLocales.sidebar.deleteChat)}
                    onOpenAction={() => onOpenChatAction(conversation.id)}
                    onDeleteAction={() => setPendingDeleteId(conversation.id)}
                />
            ))}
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
        </div>
    )
}
