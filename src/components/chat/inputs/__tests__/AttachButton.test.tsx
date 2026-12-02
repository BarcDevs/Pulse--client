import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    fireEvent,
    render,
    screen
} from '@testing-library/react'

import { chatLocales } from '@/locales/chatLocales'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

import { AttachButton } from '../AttachButton'

describe('AttachButton', () => {
    it('names the button for assistive tech', () => {
        render(<AttachButton onFilesSelected={vi.fn()}/>)

        expect(
            screen.getByRole('button', { name: chatLocales.attach.label })
        ).toBeTruthy()
    })

    it('reports the files chosen in the picker', () => {
        const onFilesSelected = vi.fn()
        const { container } = render(
            <AttachButton onFilesSelected={onFilesSelected}/>
        )
        const file = new File(['x'], 'scan.png', { type: 'image/png' })
        const input = container.querySelector('input[type="file"]') as HTMLInputElement

        fireEvent.change(input, { target: { files: [file] } })

        expect(onFilesSelected).toHaveBeenCalledWith([file])
    })
})
