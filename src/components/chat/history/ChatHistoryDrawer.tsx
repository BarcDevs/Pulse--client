'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import {
    ArrowLeft,
    ArrowRight,
    Plus
} from 'lucide-react'

import type { ChatConversation } from '@/types/chat'

import { Button } from '@/components/shared/buttons/Button'
import { IconButton } from '@/components/shared/buttons/IconButton'
import {
    Sheet,
    SheetContent,
    SheetTitle
} from '@/components/ui/sheet'

import { useDirection } from '@/hooks/useDirection'

import { chatLocales } from '@/locales/chatLocales'

import { ChatHistoryList } from './ChatHistoryList'

type ChatHistoryDrawerProps = {
    conversations: ChatConversation[]
    isLoading: boolean
    activeConversationId: string | null
    onNewChatAction: () => void
    onOpenChatAction: (id: string) => void
    onDeleteChatAction: (id: string) => Promise<void>
}

const EDGE_TAB_STYLES = 'top-1/2 h-14 w-7 -translate-y-1/2 rounded-s-xl rounded-e-none border-e-0 shadow-md'

// Phones and tablets: an edge tab opens the history from the end side, as in the design
export const ChatHistoryDrawer = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction,
    onDeleteChatAction
}: ChatHistoryDrawerProps) => {
    const t = useTranslations()
    const dir = useDirection()
    const [isOpen, setIsOpen] = useState(false)
    const isRtl = dir === 'rtl'
    const CloseIcon = isRtl ? ArrowLeft : ArrowRight
    const OpenIcon = isRtl ? ArrowRight : ArrowLeft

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
                    <OpenIcon className={'size-3.5'}/>
                </IconButton>
            )}

            <Sheet
                open={isOpen}
                onOpenChange={setIsOpen}
            >
                <SheetContent
                    side={isRtl ? 'left' : 'right'}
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
                        <CloseIcon className={'size-3.5'}/>
                    </IconButton>
                    <div className={'flex h-full flex-col'}>
                        {conversations.length > 0 && (
                            <div className={'border-b border-border p-4'}>
                                <Button
                                    className={'w-full'}
                                    onClick={() => {
                                        onNewChatAction()
                                        setIsOpen(false)
                                    }}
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
                            onNewChatAction={() => {
                                onNewChatAction()
                                setIsOpen(false)
                            }}
                            onOpenChatAction={(id) => {
                                onOpenChatAction(id)
                                setIsOpen(false)
                            }}
                            onDeleteChatAction={onDeleteChatAction}
                        />
                    </div>
                </SheetContent>
            </Sheet>
        </>
    )
}
