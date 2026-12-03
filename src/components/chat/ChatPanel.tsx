'use client'

import type { ChatConversation } from '@/types/chat'

import { StickySidebar } from '@/components/shared/StickySidebar'

import { FEATURES } from '@/config/features'

import { ChatHistoryHeader } from './history/ChatHistoryHeader'
import { ChatHistoryList } from './history/ChatHistoryList'
import { ChatInsightsToggle } from './ChatInsightsToggle'

type ChatPanelProps = {
    conversations: ChatConversation[]
    isLoading: boolean
    activeConversationId: string | null
    onNewChatAction: () => void
    onOpenChatAction: (id: string) => void
    onDeleteChatAction: (id: string) => Promise<void>
    onRenameChatAction: (id: string, title: string) => Promise<void>
}

const PANEL_WIDTH = 'w-68'

// The chat page is one fixed screen, so the panel is a plain column that scrolls on its own
export const ChatPanel = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction,
    onDeleteChatAction,
    onRenameChatAction
}: ChatPanelProps) => (
    <>
        <StickySidebar className={`hidden shrink-0 flex-col border-s border-border bg-surface-card lg:flex ${PANEL_WIDTH}`}>
            {conversations.length > 0
                && <ChatHistoryHeader onNewChatAction={onNewChatAction}/>
            }

            <ChatHistoryList
                conversations={conversations}
                isLoading={isLoading}
                activeConversationId={activeConversationId}
                onNewChatAction={onNewChatAction}
                onOpenChatAction={onOpenChatAction}
                onDeleteChatAction={onDeleteChatAction}
                onRenameChatAction={onRenameChatAction}
            />

            {FEATURES.chatInsightsPanel && <ChatInsightsToggle/>}
        </StickySidebar>
    </>
)
