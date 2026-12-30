import type { ComponentProps } from 'react'

import { Switch } from '@/components/ui/switch'

import { cn } from '@/lib/utils'

export const ControlSwitch = ({
    className,
    ...props
}: ComponentProps<typeof Switch>) => (
    <Switch
        {...props}
        className={cn('scale-x-150 scale-y-150 transition-opacity hover:opacity-80', className)}
    />
)
