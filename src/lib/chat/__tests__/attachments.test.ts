import {
    describe,
    expect,
    it
} from 'vitest'

import {
    CHAT_ATTACHMENT_MAX_BYTES,
    CHAT_ATTACHMENT_MAX_FILES
} from '@/constants/chat'

import { addChatAttachments } from '../attachments'

const makeFile = (
    name: string,
    type: string,
    size = 10
) => {
    const file = new File(['x'], name, { type })

    Object.defineProperty(file, 'size', { value: size })

    return file
}

describe('addChatAttachments', () => {
    it('accepts images and PDFs', () => {
        const result = addChatAttachments([], [
            makeFile('a.png', 'image/png'),
            makeFile('b.pdf', 'application/pdf')
        ])

        expect(result.files).toHaveLength(2)
        expect(result.hasRejected).toBe(false)
    })

    it('rejects other types and oversized files', () => {
        const result = addChatAttachments([], [
            makeFile('a.exe', 'application/octet-stream'),
            makeFile('big.png', 'image/png', CHAT_ATTACHMENT_MAX_BYTES + 1),
            makeFile('ok.png', 'image/png')
        ])

        expect(result.files.map((file) => file.name)).toEqual(['ok.png'])
        expect(result.hasRejected).toBe(true)
    })

    it('caps the total number of files', () => {
        const current = Array.from(
            { length: CHAT_ATTACHMENT_MAX_FILES },
            (_, index) => makeFile(`${index}.png`, 'image/png')
        )

        const result = addChatAttachments(
            current,
            [makeFile('extra.png', 'image/png')]
        )

        expect(result.files).toHaveLength(CHAT_ATTACHMENT_MAX_FILES)
        expect(result.hasRejected).toBe(true)
    })
})
