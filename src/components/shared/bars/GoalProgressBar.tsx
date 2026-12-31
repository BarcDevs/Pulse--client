import { Progress } from '@/components/ui/progress'

type GoalProgressBarProps = {
    label: string
    progress: number
    variant?: 'default' | 'white'
}

export const GoalProgressBar = ({
    label,
    progress,
    variant = 'default'
}: GoalProgressBarProps) => (
    <div>
        <div className={variant === 'white'
            ? 'flex items-center justify-between text-sm'
            : 'flex items-center justify-between mb-2'}>
            <span className={variant === 'white'
                ? 'text-xs font-medium uppercase tracking-wider text-on-fill/80'
                : 'text-sm'}>
                {label}
            </span>
            <span className={variant === 'white'
                ? 'font-medium'
                : 'text-sm font-medium'}>
                {progress}%
            </span>
        </div>
        {variant === 'white'
            ? <Progress
                value={progress}
                className={'mt-2 h-2 bg-on-fill/20 *:data-[slot=progress-indicator]:bg-on-fill'}
            />
            : <div className={'h-2 bg-on-fill/20 rounded-full overflow-hidden'}>
                <div
                    className={'h-full bg-on-fill rounded-full transition-all'}
                    style={{ width: `${progress}%` }}
                />
            </div>
        }
    </div>
)
