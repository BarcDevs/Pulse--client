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

// The chat page is one fixed screen, so the panel is a plain column that scrolls on its own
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
            <StickySidebar className={`hidden shrink-0 flex-col border-s border-border bg-surface-card lg:flex ${PANEL_WIDTH}`}>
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
