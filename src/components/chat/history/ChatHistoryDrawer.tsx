'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import {
    ArrowLeft,
    ArrowRight,
    Plus
} from 'lucide-react'

import type { ChatConversation } from '@/types/chat'

import { Button } from '@/components/ui/button'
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
}

// Phones and tablets: an edge tab opens the history from the end side, as in the design
export const ChatHistoryDrawer = ({
    conversations,
    isLoading,
    activeConversationId,
    onNewChatAction,
    onOpenChatAction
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
                <button
                    type={'button'}
                    aria-label={t(chatLocales.sidebar.openHistory)}
                    onClick={() => setIsOpen(true)}
                    className={'fixed end-0 top-1/2 z-40 flex h-14 w-7 -translate-y-1/2 items-center justify-center rounded-s-xl border border-e-0 border-border bg-surface-card text-primary shadow-md lg:hidden'}
                >
                    <OpenIcon className={'size-3.5'}/>
                </button>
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
                    <div className={'flex h-full flex-col'}>
                        <div className={'flex gap-2 border-b border-border p-4'}>
                            <Button
                                className={'flex-1'}
                                onClick={() => {
                                    onNewChatAction()
                                    setIsOpen(false)
                                }}
                            >
                                <Plus className={'size-3.5'}/>
                                {t(chatLocales.sidebar.newChat)}
                            </Button>
                            <Button
                                variant={'outline'}
                                size={'icon'}
                                aria-label={t(chatLocales.sidebar.closeHistory)}
                                onClick={() => setIsOpen(false)}
                            >
                                <CloseIcon className={'size-3.5'}/>
                            </Button>
                        </div>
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
                        />
                    </div>
                </SheetContent>
            </Sheet>
        </>
    )
}
