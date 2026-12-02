'use client'

import { useLocale, useTranslations } from 'next-intl'

import { Plus } from 'lucide-react'

import type { ChatConversation } from '@/types/chat'

import { StickySidebar } from '@/components/shared/StickySidebar'
import { Button } from '@/components/ui/button'

import { formatChatDate } from '@/lib/chat/formatChatDate'

import { FEATURES } from '@/config/features'

import { chatLocales } from '@/locales/chatLocales'

import { ChatHistoryItem } from './history/ChatHistoryItem'
import { ChatInsightsToggle } from './ChatInsightsToggle'

type ChatPanelProps = {
    conversations: ChatConversation[]
    isLoading: boolean
    activeConversationId: string | null
    onNewChatAction: () => void
    onOpenChatAction: (id: string) => void
}

const PANEL_WIDTH = 'w-68'

// The chat area is exactly one screen tall, so the panel can only stay put while the
// page scrolls (footer) by being fixed; the spacer keeps its place in the layout
export const ChatPanel = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction
}: ChatPanelProps) => {
    const t = useTranslations()
    const locale = useLocale()
    const hasHistory = conversations.length > 0
    const isEmptyHistory = !isLoading && !hasHistory

    return (
        <>
            <div className={`hidden shrink-0 lg:block ${PANEL_WIDTH}`}/>
            <StickySidebar className={`below-header hidden h-[calc(100dvh-var(--header-offset))] end-0 shrink-0 flex-col border-s border-border bg-surface-card lg:fixed lg:flex ${PANEL_WIDTH}`}>
                {hasHistory && (
                    <div className={'border-b border-border p-4'}>
                        <Button
                            className={'w-full'}
                            onClick={onNewChatAction}
                        >
                            <Plus className={'size-3.5'}/>
                            {t(chatLocales.sidebar.newChat)}
                        </Button>
                    </div>
                )}

                <div className={'flex-1 overflow-y-auto px-2.5 py-3.5'}>
                    <p className={'label-uppercase px-2 pb-2 text-muted-foreground'}>
                        {t(chatLocales.sidebar.historyTitle)}
                    </p>
                    {isEmptyHistory && (
                        <div className={'flex flex-col items-center gap-3 px-2 py-6 text-center'}>
                            <p className={'text-sm font-medium text-foreground'}>
                                {t(chatLocales.sidebar.historyEmptyTitle)}
                            </p>
                            <p className={'text-xs text-muted-foreground'}>
                                {t(chatLocales.sidebar.historyEmptyText)}
                            </p>
                            <Button
                                variant={'outline'}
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
                            onOpenAction={() => onOpenChatAction(conversation.id)}
                        />
                    ))}
                </div>

                {FEATURES.chatInsightsPanel && <ChatInsightsToggle/>}
            </StickySidebar>
        </>
    )
}
