import { useTranslations } from 'next-intl'

import { goalsLocales } from '@/locales/goalsLocales'

import { GoalProgressRing } from './GoalProgressRing'

type GoalProgressCardProps = {
    percentage: number
}

export const GoalProgressCard = ({
    percentage
}: GoalProgressCardProps) => {
    const t = useTranslations()

    return (
        <div className={'bg-primary-foreground border border-outline/20 shadow-sm p-6 rounded-xl flex flex-col items-center justify-center shrink-0 min-w-45'}>
            <div className={'relative w-24 h-24 mb-3'}>
                <GoalProgressRing
                    percentage={percentage}
                    size={96}
                />
                <div className={'absolute inset-0 flex items-center justify-center'}>
                    <span className={'font-bold text-xl font-headline text-on-surface'}>
                        {`${percentage}%`}
                    </span>
                </div>
            </div>
            <span className={'text-xs font-bold uppercase tracking-widest text-outline'}>
                {t(goalsLocales.detail.overallProgress)}
            </span>
        </div>
    )
}
