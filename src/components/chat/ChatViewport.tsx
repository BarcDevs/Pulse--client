'use client'

import { ReactNode } from 'react'

import { useDocumentTop } from '@/hooks/ui/useDocumentTop'

type ChatViewportProps = {
    children: ReactNode
}

// Exactly one screen tall (above the phone's bottom bar), so the messages scroll inside it
// and the composer stays at the bottom of the screen
export const ChatViewport = ({
    children
}: ChatViewportProps) => {
    const {
        ref,
        top
    } = useDocumentTop<HTMLDivElement>()

    return (
        <div
            ref={ref}
            className={'flex h-[calc(100dvh-9rem)] min-h-96 [--chat-bottom-inset:5rem] md:h-[calc(100dvh-4rem)] md:[--chat-bottom-inset:0px]'}
            style={top === null
                ? undefined
                : { height: `calc(100dvh - ${top}px - var(--chat-bottom-inset))` }}
        >
            {children}
        </div>
    )
}
