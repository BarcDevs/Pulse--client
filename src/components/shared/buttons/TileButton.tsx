import { ComponentProps } from 'react'

import { Button } from '@/components/shared/buttons/Button'

import { cn } from '@/lib/utils'

type TileButtonAlign = 'center' | 'start'

type TileButtonLook = 'filled' | 'outlined' | 'dashed'

type TileButtonProps = Omit<ComponentProps<typeof Button>, 'variant' | 'size'> & {
    align?: TileButtonAlign
    look?: TileButtonLook
}

const alignStyles: Record<TileButtonAlign, string> = {
    center: 'items-center text-center',
    start: 'items-start text-start'
}

const lookStyles: Record<TileButtonLook, {
    variant: 'ghost' | 'secondary'
    className: string
}> = {
    filled: {
        variant: 'ghost',
        className: 'bg-surface-section text-foreground hover:bg-muted'
    },
    outlined: {
        variant: 'secondary',
        className: 'border-border bg-card hover:bg-card'
    },
    dashed: {
        variant: 'ghost',
        className: 'border-2 border-dashed border-primary/70 bg-transparent text-primary dark:text-primary-deep shadow-none hover:bg-primary/5'
    }
}

export const TileButton = ({
    align = 'center',
    look = 'filled',
    className,
    ...props
}: TileButtonProps) => (
    <Button
        variant={lookStyles[look].variant}
        className={cn(
            'h-auto flex-col whitespace-normal rounded-xl p-6',
            alignStyles[align],
            lookStyles[look].className,
            className
        )}
        {...props}
    />
)
