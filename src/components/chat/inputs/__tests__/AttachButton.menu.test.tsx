import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { chatLocales } from '@/locales/chatLocales'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

import { AttachButton } from '../AttachButton'

describe('AttachButton menu', () => {
    it('opens the file picker from the menu item', async () => {
        const { container } = render(
            <AttachButton onFilesSelected={vi.fn()}/>
        )
        const input = container.querySelector('input[type="file"]') as HTMLInputElement
        const openPicker = vi.spyOn(input, 'click')

        await userEvent.click(
            screen.getByRole('button', { name: chatLocales.attach.label })
        )
        await userEvent.click(
            screen.getByRole('menuitem', { name: chatLocales.attach.label })
        )

        expect(openPicker).toHaveBeenCalled()
    })
})
