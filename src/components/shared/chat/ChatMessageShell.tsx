import {
    ComponentProps,
    ReactNode
} from 'react'

import {
    Message,
    MessageContent
} from '@/components/ui/message'

import { cn } from '@/lib/utils'

type ChatMessageShellProps = Omit<ComponentProps<typeof Message>, 'align'> & {
    speaker: 'user' | 'assistant'
    avatar: ReactNode
}

// The user's message sits at the start side of the language, Spark's at the end
export const ChatMessageShell = ({
    speaker,
    avatar,
    className,
    children,
    ...props
}: ChatMessageShellProps) => (
    <Message
        align={speaker === 'user'
            ? 'start'
            : 'end'}
        className={cn('gap-3', className)}
        {...props}
    >
        {avatar}

        <MessageContent className={'gap-1'}>
            {children}
        </MessageContent>
    </Message>
)
