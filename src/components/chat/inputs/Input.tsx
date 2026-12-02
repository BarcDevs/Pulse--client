'use client'

import { KeyboardEvent } from 'react'

import { ChatSuggestionsPanel } from '../suggestions/ChatSuggestionsPanel'

import { AttachmentList } from './AttachmentList'
import { ChatInputField } from './ChatInputField'

type ChatInputProps = {
    value: string
    showSuggestions?: boolean
    attachments?: File[]
    onAttachAction?: (files: File[]) => void
    onRemoveAttachmentAction?: (index: number) => void
    onSuggestionAction: (suggestion: string) => void
    onChangeAction: (value: string) => void
    onSendAction: () => void
}

export const ChatInput = ({
    value,
    showSuggestions = true,
    attachments = [],
    onAttachAction,
    onRemoveAttachmentAction,
    onSuggestionAction,
    onChangeAction,
    onSendAction
}: ChatInputProps) => {
    const handleKeyDown = (
        e: KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            onSendAction()
        }
    }

    return (
        <div className={'sticky bottom-20 z-10 border-t border-border bg-surface-card p-4 lg:static'}>
            <div className={'mx-auto max-w-3xl'}>
                {showSuggestions
                    && <ChatSuggestionsPanel
                        onSuggestionClick={onSuggestionAction}
                    />
                }
                {attachments.length > 0 && onRemoveAttachmentAction
                    && <AttachmentList
                        files={attachments}
                        onRemove={onRemoveAttachmentAction}
                    />
                }
                <ChatInputField
                    value={value}
                    onChange={onChangeAction}
                    onAttach={onAttachAction}
                    onSend={onSendAction}
                    onKeyDown={handleKeyDown}
                />
            </div>
        </div>
    )
}
