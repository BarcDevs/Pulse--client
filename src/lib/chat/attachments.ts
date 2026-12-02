import {
    CHAT_ATTACHMENT_MAX_BYTES,
    CHAT_ATTACHMENT_MAX_FILES
} from '@/constants/chat'

type AttachmentResult = {
    files: File[]
    hasRejected: boolean
}

const isAllowedType = (file: File): boolean =>
    file.type.startsWith('image/') || file.type === 'application/pdf'

const isAllowed = (file: File): boolean =>
    isAllowedType(file) && file.size <= CHAT_ATTACHMENT_MAX_BYTES

export const addChatAttachments = (
    current: File[],
    incoming: File[]
): AttachmentResult => {
    const allowed = incoming.filter(isAllowed)
    const merged = [...current, ...allowed]
        .slice(0, CHAT_ATTACHMENT_MAX_FILES)

    return {
        files: merged,
        hasRejected: allowed.length !== incoming.length
            || current.length + allowed.length > CHAT_ATTACHMENT_MAX_FILES
    }
}
