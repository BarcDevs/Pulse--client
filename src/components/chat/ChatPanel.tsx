'use client'

import { useTranslations } from 'next-intl'

import { Plus } from 'lucide-react'

import type { ChatConversation } from '@/types/chat'

import { Button } from '@/components/shared/buttons/Button'
import { StickySidebar } from '@/components/shared/StickySidebar'

import { FEATURES } from '@/config/features'

import { chatLocales } from '@/locales/chatLocales'

import { ChatHistoryList } from './history/ChatHistoryList'
import { ChatInsightsToggle } from './ChatInsightsToggle'

type ChatPanelProps = {
    conversations: ChatConversation[]
    isLoading: boolean
    activeConversationId: string | null
    onNewChatAction: () => void
    onOpenChatAction: (id: string) => void
    onDeleteChatAction: (id: string) => Promise<void>
}

const PANEL_WIDTH = 'w-68'

// The chat area is exactly one screen tall, so the panel can only stay put while the
// page scrolls (footer) by being fixed; the spacer keeps its place in the layout
export const ChatPanel = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction,
    onDeleteChatAction
}: ChatPanelProps) => {
    const t = useTranslations()

    return (
        <>
            <div className={`hidden shrink-0 lg:block ${PANEL_WIDTH}`}/>
            <StickySidebar className={`below-header hidden h-[calc(100dvh-var(--header-offset))] end-0 shrink-0 flex-col border-s border-border bg-surface-card lg:fixed lg:flex ${PANEL_WIDTH}`}>
                {conversations.length > 0 && (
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

                <ChatHistoryList
                    conversations={conversations}
                    isLoading={isLoading}
                    activeConversationId={activeConversationId}
                    onNewChatAction={onNewChatAction}
                    onOpenChatAction={onOpenChatAction}
                    onDeleteChatAction={onDeleteChatAction}
                />

                {FEATURES.chatInsightsPanel && <ChatInsightsToggle/>}
            </StickySidebar>
        </>
    )
}
