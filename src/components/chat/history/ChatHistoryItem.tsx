import { Pencil, Trash2 } from 'lucide-react'

import { IconButton } from '@/components/shared/buttons/IconButton'
import { NavItemButton } from '@/components/shared/buttons/NavItemButton'

import { cn } from '@/lib/utils'

type ChatHistoryItemProps = {
    title: string
    date: string
    isActive: boolean
    deleteLabel: string
    renameLabel: string
    onOpenAction: () => void
    onDeleteAction: () => void
    onRenameAction: () => void
}

export const ChatHistoryItem = ({
    title,
    date,
    isActive,
    deleteLabel,
    renameLabel,
    onOpenAction,
    onDeleteAction,
    onRenameAction
}: ChatHistoryItemProps) => (
    <div className={'group relative'}>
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
                // The title keeps room for the buttons only while they show
                'w-full flex-col items-start gap-0.5 px-2.5 py-2 pe-18',
                'pointer-fine:pe-2.5 pointer-fine:group-hover:pe-18 pointer-fine:group-has-focus-visible:pe-18',
                isActive && 'cursor-default'
            )}
        >
            {/* The title cuts off at its own end, and still sits at the start side of the list */}
            <span className={cn(
                'block w-full text-start text-sm',
                isActive ? 'font-semibold' : 'font-medium text-foreground'
            )}>
                <span
                    dir={'auto'}
                    className={'inline-block max-w-full truncate align-bottom'}
                >
                    {title}
                </span>
            </span>
            <span className={'block text-xs font-normal text-muted-foreground'}>
                {date}
            </span>
        </NavItemButton>
        {/* Always visible on touch screens, on hover or keyboard focus with a mouse, at any width */}
        <IconButton
            size={'sm'}
            aria-label={renameLabel}
            title={renameLabel}
            onClick={onRenameAction}
            className={'absolute end-9 top-1/2 -translate-y-1/2 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-has-focus-visible:opacity-100'}
        >
            <Pencil className={'size-3.5'}/>
        </IconButton>
        <IconButton
            size={'sm'}
            tone={'destructive'}
            aria-label={deleteLabel}
            title={deleteLabel}
            onClick={onDeleteAction}
            className={'absolute end-1 top-1/2 -translate-y-1/2 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-has-focus-visible:opacity-100'}
        >
            <Trash2 className={'size-3.5'}/>
        </IconButton>
    </div>
)
