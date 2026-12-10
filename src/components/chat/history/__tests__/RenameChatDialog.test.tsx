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
    useTranslations: () => (key: string) => key
}))

import { RenameChatDialog } from '../RenameChatDialog'

const renderDialog = () => {
    const onRename = vi.fn().mockResolvedValue(undefined)

    render(
        <RenameChatDialog
            initialTitle={'First'}
            onCloseAction={vi.fn()}
            onRenameAction={onRename}
        />
    )

    return onRename
}

describe('RenameChatDialog', () => {
    it('saves the trimmed new name', async () => {
        const onRename = renderDialog()

        fireEvent.change(
            screen.getByLabelText(chatLocales.sidebar.renameTitle, { selector: 'input' }),
            { target: { value: '  Sleep  ' } }
        )
        fireEvent.click(screen.getByText(chatLocales.sidebar.renameConfirm))

        await waitFor(() => expect(onRename).toHaveBeenCalledWith('Sleep'))
    })

    it('does not save an empty name', () => {
        renderDialog()

        fireEvent.change(
            screen.getByLabelText(chatLocales.sidebar.renameTitle, { selector: 'input' }),
            { target: { value: '   ' } }
        )

        expect(screen.getByText(chatLocales.sidebar.renameConfirm)).toHaveProperty('disabled', true)
    })
})
