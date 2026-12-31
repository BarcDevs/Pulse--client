import type {
    ClassName,
    ContextProps
} from '@/types/react'

import {
    getScoreTop,
    SCORE_MAX,
    SCORE_MIN
} from '@/lib/scoreChart'
import { cn } from '@/lib/utils'

type ScoreGridProps = ContextProps & {
    className?: ClassName
}

const GRID_LINES = [SCORE_MAX, 5, SCORE_MIN]

// The gridlines and score labels the guest charts draw on
export const ScoreGrid = ({
    className,
    children
}: ScoreGridProps) => (
    <div className={cn('relative', className)}>
        {GRID_LINES.map((line) => (
            <div
                key={line}
                className={'absolute inset-x-0 border-t border-border'}
                style={{
                    top: `${getScoreTop(line)}%`
                }}
            >
                <span className={'absolute -top-2.25 start-0 text-[11px] text-muted-foreground'}>
                    {line}
                </span>
            </div>
        ))}
        <div className={'absolute inset-y-0 start-6.5 end-0'}>
            {children}
        </div>
    </div>
)
