import { NavItemButton } from '@/components/shared/buttons/NavItemButton'

import { cn } from '@/lib/utils'

type ChatHistoryItemProps = {
    title: string
    date: string
    isActive: boolean
    onOpenAction: () => void
}

export const ChatHistoryItem = ({
    title,
    date,
    isActive,
    onOpenAction
}: ChatHistoryItemProps) => (
    <NavItemButton
        soft
        layout={'compact'}
        isActive={isActive}
        aria-current={isActive ? 'true' : undefined}
        onClick={() => {
            if (!isActive)
                onOpenAction()
        }}
        className={cn(
            'mb-0.5 flex-col items-start gap-0.5 px-2.5 py-2',
            isActive && 'cursor-default'
        )}
    >
        <span className={cn(
            'block w-full truncate text-start text-sm',
            isActive ? 'font-semibold' : 'font-medium text-foreground'
        )}>
            {title}
        </span>
        <span className={'block text-xs font-normal text-muted-foreground'}>
            {date}
        </span>
    </NavItemButton>
)
