'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import {
    ArrowLeft,
    ArrowRight
} from 'lucide-react'

import type { ChatConversation } from '@/types/chat'

import { IconButton } from '@/components/shared/buttons/IconButton'
import {
    Sheet,
    SheetContent,
    SheetTitle
} from '@/components/ui/sheet'

import { chatLocales } from '@/locales/chatLocales'

import { ChatHistoryHeader } from './ChatHistoryHeader'
import { ChatHistoryList } from './ChatHistoryList'

type ChatHistoryDrawerProps = {
    conversations: ChatConversation[]
    isLoading: boolean
    activeConversationId: string | null
    onNewChatAction: () => void
    onOpenChatAction: (id: string) => void
    onDeleteChatAction: (id: string) => Promise<void>
    onRenameChatAction: (id: string, title: string) => Promise<void>
}

const EDGE_TAB_STYLES = 'top-1/2 h-14 w-7 -translate-y-1/2 rounded-s-xl rounded-e-none border-e-0 shadow-md'

// Phones and tablets: an edge tab opens the history from the end side, as in the design
export const ChatHistoryDrawer = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction,
    onDeleteChatAction,
    onRenameChatAction
}: ChatHistoryDrawerProps) => {
    const t = useTranslations()
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            {!isOpen && (
                <IconButton
                    outlined
                    tone={'primary'}
                    aria-label={t(chatLocales.sidebar.openHistory)}
                    onClick={() => setIsOpen(true)}
                    className={EDGE_TAB_STYLES + ' fixed end-0 z-40 lg:hidden'}
                >
                    <ArrowLeft className={'size-3.5 rtl:-scale-x-100'}/>
                </IconButton>
            )}

            <Sheet
                open={isOpen}
                onOpenChange={setIsOpen}
            >
                <SheetContent
                    side={'end'}
                    className={'w-[82%] max-w-80 p-0 md:w-75'}
                    showCloseButton={false}
                >
                    <SheetTitle className={'sr-only'}>
                        {t(chatLocales.sidebar.historyTitle)}
                    </SheetTitle>
                    {/* Same tab as the one that opened it, on the drawer's edge, pointing back */}
                    <IconButton
                        outlined
                        tone={'primary'}
                        aria-label={t(chatLocales.sidebar.closeHistory)}
                        onClick={() => setIsOpen(false)}
                        className={EDGE_TAB_STYLES + ' absolute end-full'}
                    >
                        <ArrowRight className={'size-3.5 rtl:-scale-x-100'}/>
                    </IconButton>
                    <div className={'flex h-full flex-col'}>
                        {conversations.length > 0 && (
                            <ChatHistoryHeader
                                onNewChatAction={() => {
                                    onNewChatAction()
                                    setIsOpen(false)
                                }}
                            />
                        )}
                        <ChatHistoryList
                            conversations={conversations}
                            isLoading={isLoading}
                            activeConversationId={activeConversationId}
                            onNewChatAction={() => {
                                onNewChatAction()
                                setIsOpen(false)
                            }}
                            onOpenChatAction={(id) => {
                                onOpenChatAction(id)
                                setIsOpen(false)
                            }}
                            onDeleteChatAction={onDeleteChatAction}
                            onRenameChatAction={onRenameChatAction}
                        />
                    </div>
                </SheetContent>
            </Sheet>
        </>
    )
}
