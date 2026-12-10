import { ReactNode } from 'react'

import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle
} from '@/components/ui/empty'

import { cn } from '@/lib/utils'

// The welcome size gives up its picture, then its text, on short windows so it stays centered
type ChatEmptyProps = {
    size?: 'welcome' | 'compact'
    media?: ReactNode
    title: ReactNode
    text: string
    children?: ReactNode
}

const sizeStyles = {
    welcome: {
        root: 'gap-3.5 text-wrap px-2 py-6 md:px-6 md:py-8 [@media(max-height:620px)]:gap-2 [@media(max-height:620px)]:py-2',
        header: 'max-w-105 gap-3.5 [@media(max-height:620px)]:gap-2',
        media: 'mb-0 [@media(max-height:620px)]:hidden',
        title: 'text-xl font-bold text-foreground',
        text: 'text-sm leading-relaxed [@media(max-height:740px)]:hidden'
    },
    compact: {
        root: 'flex-none gap-3 px-2 py-6 md:px-2 md:py-6',
        header: 'gap-3',
        media: 'mb-0',
        title: 'text-sm font-medium text-foreground',
        text: 'text-xs'
    }
} as const

export const ChatEmpty = ({
    size = 'welcome',
    media,
    title,
    text,
    children
}: ChatEmptyProps) => (
    <Empty className={sizeStyles[size].root}>
        <EmptyHeader className={sizeStyles[size].header}>
            {media && (
                <EmptyMedia className={sizeStyles[size].media}>
                    {media}
                </EmptyMedia>
            )}
            <EmptyTitle className={cn('tracking-normal', sizeStyles[size].title)}>
                {title}
            </EmptyTitle>
            <EmptyDescription className={sizeStyles[size].text}>
                {text}
            </EmptyDescription>
        </EmptyHeader>
        {children}
    </Empty>
)
