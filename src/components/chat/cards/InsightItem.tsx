import { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

type InsightTone = 'accent' | 'primary'

type InsightItemProps = {
    icon: LucideIcon
    tone: InsightTone
    label: string
    title: string
    description: string
}

const toneStyles: Record<InsightTone, { card: string, label: string }> = {
    accent: { card: 'bg-accent-ai-light', label: 'text-accent-ai' },
    primary: { card: 'bg-primary-light', label: 'text-primary' }
}

export const InsightItem = ({
    icon: Icon,
    tone,
    label,
    title,
    description
}: InsightItemProps) => (
    <div className={cn('rounded-xl p-4', toneStyles[tone].card)}>
        <div className={'mb-2 flex items-center gap-2'}>
            <div className={'flex--center size-6.5 rounded-lg bg-white/60 dark:bg-card/60'}>
                <Icon className={cn('size-3.5', toneStyles[tone].label)}/>
            </div>
            <p
                className={cn(
                    'text-xs font-bold uppercase tracking-wider',
                    toneStyles[tone].label
                )}
            >
                {label}
            </p>
        </div>
        <p className={'text-sm font-semibold text-foreground'}>
            {title}
        </p>
        <p className={'mt-1 text-xs leading-relaxed text-muted-foreground'}>
            {description}
        </p>
    </div>
)
