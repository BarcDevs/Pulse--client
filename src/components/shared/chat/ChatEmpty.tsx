import { ReactNode } from 'react'

import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle
} from '@/components/ui/empty'

import { cn } from '@/lib/utils'

type ChatEmptyProps = {
    size?: 'welcome' | 'compact'
    media?: ReactNode
    title: ReactNode
    text: string
    children?: ReactNode
}

const sizeStyles = {
    welcome: {
        root: 'gap-3.5 text-wrap px-2 py-6 md:px-6 md:py-8',
        header: 'max-w-105 gap-3.5',
        title: 'text-xl font-bold text-foreground',
        text: 'text-sm leading-relaxed'
    },
    compact: {
        root: 'flex-none gap-3 px-2 py-6 md:px-2 md:py-6',
        header: 'gap-3',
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
                <EmptyMedia className={'mb-0'}>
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
