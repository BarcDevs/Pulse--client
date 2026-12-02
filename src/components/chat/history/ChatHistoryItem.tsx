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
    <button
        type={'button'}
        aria-current={isActive ? 'true' : undefined}
        onClick={() => {
            if (!isActive)
                onOpenAction()
        }}
        className={cn(
            'mb-0.5 block w-full rounded-lg px-2.5 py-2 text-start',
            isActive
                ? 'cursor-default bg-primary-light'
                : 'cursor-pointer hover:bg-surface-page'
        )}
    >
        <span className={cn(
            'block truncate text-sm',
            isActive
                ? 'font-semibold text-primary'
                : 'font-medium text-foreground'
        )}>
            {title}
        </span>
        <span className={'mt-0.5 block text-xs text-muted-foreground'}>
            {date}
        </span>
    </button>
)
