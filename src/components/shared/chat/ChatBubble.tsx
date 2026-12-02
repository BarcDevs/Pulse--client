import { ReactNode } from 'react'

import { ClassName } from '@/types/react'

import {
    Bubble,
    BubbleContent
} from '@/components/ui/bubble'

import { cn } from '@/lib/utils'

type ChatBubbleProps = {
    speaker: 'user' | 'assistant'
    className?: ClassName
    children: ReactNode
}

// bubble.tsx colors the content from the parent, so Spark's card look is set there too
const SPARK_STYLES = '*:data-[slot=bubble-content]:bg-surface-card *:data-[slot=bubble-content]:text-foreground'

export const ChatBubble = ({
    speaker,
    className,
    children
}: ChatBubbleProps) => {
    const isUser = speaker === 'user'

    return (
        <Bubble
            variant={isUser
                ? 'default'
                : 'secondary'}
            align={isUser
                ? 'start'
                : 'end'}
            className={cn(
                'max-w-full',
                !isUser && SPARK_STYLES
            )}
        >
            <BubbleContent
                className={cn(
                    'whitespace-pre-wrap rounded-[14px] px-4 py-3',
                    isUser
                        ? 'rounded-ss-[4px]'
                        : 'rounded-se-[4px] shadow-sm',
                    className
                )}
            >
                {children}
            </BubbleContent>
        </Bubble>
    )
}
