'use client'

import { useEffect } from 'react'

import { useMessageScroller } from '@/components/ui/message-scroller'

type ScrollToSentMessageProps = {
    messageId?: string
}

// The scroller follows new text only while the reader is at the end; sending a message
// (or opening a conversation) always goes there
export const ScrollToSentMessage = ({
    messageId
}: ScrollToSentMessageProps) => {
    const { scrollToEnd } = useMessageScroller()

    useEffect(() => {
        if (messageId)
            scrollToEnd({ behavior: 'auto' })
    }, [messageId, scrollToEnd])

    return null
}
