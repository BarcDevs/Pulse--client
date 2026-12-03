import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    fireEvent,
    render,
    screen,
    waitFor
} from '@testing-library/react'

import { chatLocales } from '@/locales/chatLocales'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key,
    useLocale: () => 'en-US'
}))

import { ChatHistoryList } from '../ChatHistoryList'

const conversations = [
    {
        id: 'c1',
        title: 'First',
        updatedAt: '2026-12-02T10:00:00.000Z'
    },
    {
        id: 'c2',
        title: 'Second',
        updatedAt: '2026-12-01T10:00:00.000Z'
    }
]

const renderList = (onDelete = vi.fn().mockResolvedValue(undefined)) => {
    render(
        <ChatHistoryList
            conversations={conversations}
            isLoading={false}
            activeConversationId={null}
            onNewChatAction={vi.fn()}
            onOpenChatAction={vi.fn()}
            onDeleteChatAction={onDelete}
            onRenameChatAction={vi.fn()}
        />
    )

    return onDelete
}

describe('ChatHistoryList delete', () => {
    it('asks first, and deletes only after the confirmation', async () => {
        const onDelete = renderList()

        fireEvent.click(
            screen.getAllByLabelText(chatLocales.sidebar.deleteChat)[1]
        )

        expect(onDelete).not.toHaveBeenCalled()

        fireEvent.click(screen.getByText(chatLocales.sidebar.deleteConfirm))

        await waitFor(() => expect(onDelete).toHaveBeenCalledWith('c2'))
    })

    it('does nothing when the user cancels', () => {
        const onDelete = renderList()

        fireEvent.click(
            screen.getAllByLabelText(chatLocales.sidebar.deleteChat)[0]
        )
        fireEvent.click(screen.getByText(chatLocales.sidebar.deleteCancel))

        expect(onDelete).not.toHaveBeenCalled()
    })
})
