'use client'

import { useState } from 'react'

import { useLocale, useTranslations } from 'next-intl'

import { parseISO } from 'date-fns'
import { he } from 'date-fns/locale'
import { Plus } from 'lucide-react'

import { Goal, MilestoneStatus } from '@/types/goals'

import { Button } from '@/components/shared/buttons/Button'
import { TileButton } from '@/components/shared/buttons/TileButton'

import { useGoalMilestones } from '@/hooks/context/useGoalMilestones'

import { formatByUserPreference } from '@/lib/time'

import { goalsLocales } from '@/locales/goalsLocales'

import { AddMilestoneModal } from './form/AddMilestoneModal'
import { GoalProgressCard } from './GoalProgressCard'

type GoalDetailHeaderProps = {
    goal: Goal
}

export const GoalDetailHeader = ({
    goal
}: GoalDetailHeaderProps) => {
    const t = useTranslations()
    const locale = useLocale()
    const dateFnsLocale = locale === 'he-IL' ? he : undefined
    const [addMilestoneOpen, setAddMilestoneOpen] = useState(false)
    const { milestones } = useGoalMilestones()
    const openAddMilestone = () => setAddMilestoneOpen(true)

    const completedCount = milestones.filter(
        (m) => m.status === MilestoneStatus.COMPLETED
    ).length
    const percentage = milestones.length > 0
        ? Math.round((completedCount / milestones.length) * 100)
        : 0

    const targetDateFormatted = goal.targetDate
        ? formatByUserPreference(
            parseISO(goal.targetDate),
            false,
            'dd MMM yyyy',
            dateFnsLocale
        )
        : null

    return (
        <>
            <section className={'mb-12'}>
                <div className={'flex flex-col md:flex-row justify-between gap-8 mb-8'}>
                    <div className={'flex-1'}>
                        <h2 className={'text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-on-surface mb-4'}>
                            {goal.title}
                        </h2>
                        {goal.description && (
                            <p className={'text-lg text-on-surface-variant max-w-2xl leading-relaxed mb-6'}>
                                {goal.description}
                            </p>
                        )}
                        {targetDateFormatted && (
                            <p className={'text-sm font-medium text-on-surface-variant'}>
                                {`${t(goalsLocales.detail.targetDate)}: `}
                                <span className={'font-semibold text-on-surface'}>
                                    {targetDateFormatted}
                                </span>
                            </p>
                        )}
                    </div>
                    <div className={'flex flex-col items-end gap-4'}>
                        <Button
                            onClick={openAddMilestone}
                            size={'sm'}
                            className={'hidden md:inline-flex'}
                        >
                            <Plus className={'w-4 h-4 me-2'}/>
                            {t(goalsLocales.milestones.addButton)}
                        </Button>
                        <div className={'flex w-full md:w-auto items-stretch gap-3'}>
                            <GoalProgressCard percentage={percentage}/>
                            <TileButton
                                look={'dashed'}
                                onClick={openAddMilestone}
                                className={'flex-1 min-w-0 gap-2.5 text-[15px] font-bold md:hidden'}
                            >
                                <Plus
                                    aria-hidden
                                    className={'size-6.5'}
                                />
                                {t(goalsLocales.milestones.addButton)}
                            </TileButton>
                        </div>
                    </div>
                </div>
            </section>
            <AddMilestoneModal
                open={addMilestoneOpen}
                onOpenChangeAction={setAddMilestoneOpen}
                goalId={goal.id}
            />
        </>
    )
}