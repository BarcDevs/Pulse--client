'use client'

import { KeyboardEvent } from 'react'

import { ChatSuggestionsPanel } from '../suggestions/ChatSuggestionsPanel'

import { ChatInputField } from './ChatInputField'

type ChatInputProps = {
    value: string
    showSuggestions?: boolean
    onSuggestionAction: (suggestion: string) => void
    onChangeAction: (value: string) => void
    onSendAction: () => void
}

export const ChatInput = ({
    value,
    showSuggestions = true,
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
        <div className={'border-t border-border bg-surface-card p-4'}>
            <div className={'mx-auto max-w-3xl'}>
                {showSuggestions
                    && <ChatSuggestionsPanel
                        onSuggestionClick={onSuggestionAction}
                    />
                }
                <ChatInputField
                    value={value}
                    onChange={onChangeAction}
                    onSend={onSendAction}
                    onKeyDown={handleKeyDown}
                />
            </div>
        </div>
    )
}
