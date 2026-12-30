'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { Trophy } from 'lucide-react'

import type { FormControlProps } from '@/types/forms'

import { Card } from '@/components/shared/cards/Card'
import { ActivityToggleButton } from '@/components/shared/inputs/ActivityToggleButton'
import { Input } from '@/components/shared/inputs/Input'
import {
    CardContent,
    CardHeader,
    CardTitle
} from '@/components/ui/card'

import { DEFAULT_ACTIVITIES } from '@/config/defaultActivities'

import { checkInLocales } from '@/locales/checkInLocales'
import type { CheckInSchema } from '@/validations/forms/checkInSchema'

type CheckInActivitiesProps
    = FormControlProps<CheckInSchema> & {
    suggestedActivities?: string[]
}

export const CheckInActivities = ({
    watch,
    setValueAction,
    suggestedActivities = []
}: CheckInActivitiesProps) => {
    const t = useTranslations()
    const [customActivity, setCustomActivity] = useState('')
    const selectedActivities = watch('activities') ?? []
    const activityLabels =
        t.raw('checkIn.activities.default') as Record<string, string>

    const handleActivitiesChange = (updated: string[]) => {
        setValueAction('activities', updated)
    }

    // A top activity lives only in its own row, picked or not, so it is not repeated below
    const otherActivities = DEFAULT_ACTIVITIES.filter(
        (activity) => !suggestedActivities.includes(activity)
    )
    const customActivities = selectedActivities.filter(
        (activity) =>
            !suggestedActivities.includes(activity)
            && !DEFAULT_ACTIVITIES.includes(
                activity as typeof DEFAULT_ACTIVITIES[number]
            )
    )

    const toggleActivity = (activity: string) => {
        const updated = selectedActivities
            .includes(activity)
            ? selectedActivities.filter((a) =>
                a !== activity
            ) : [
                ...selectedActivities,
                activity
            ]
        handleActivitiesChange(updated)
    }

    const addCustomActivity = () => {
        const trimmed = customActivity.trim()

        if (trimmed
            && !selectedActivities.includes(trimmed)) {
            const updated = [
                ...selectedActivities,
                trimmed
            ]
            handleActivitiesChange(updated)
            setCustomActivity('')
        }
    }

    return (
        <Card className={'mt-6'}>
            <CardHeader className={'pb-3'}>
                <div className={'flex items-center gap-2'}>
                    <Trophy className={'size-5 text-warning'}/>
                    <CardTitle className={'text-lg font-semibold'}>
                        {t(checkInLocales.activities.title)}
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className={'space-y-4'}>
                {suggestedActivities.length > 0 && (
                    <div>
                        <p className={'mb-2 text-xs text-muted-foreground'}>
                            {t(checkInLocales.activities.suggestedLabel)}
                        </p>
                        <div className={'flex flex-wrap gap-2'}>
                            {suggestedActivities.map(
                                (activity) => (
                                    <ActivityToggleButton
                                        key={activity}
                                        activity={activity}
                                        label={activityLabels[activity] ?? activity}
                                        isSelected={selectedActivities.includes(activity)}
                                        onToggle={toggleActivity}
                                    />
                                )
                            )}
                        </div>
                    </div>
                )}

                <div>
                    <p className={'mb-2 text-xs text-muted-foreground'}>
                        {t(checkInLocales.activities.allLabel)}
                    </p>
                    <div className={'flex flex-wrap gap-2'}>
                        {otherActivities.map(
                            (activity) => (
                                <ActivityToggleButton
                                    key={activity}
                                    activity={activity}
                                    label={activityLabels[activity] ?? activity}
                                    isSelected={selectedActivities.includes(activity)}
                                    onToggle={toggleActivity}
                                />
                            )
                        )}

                        {customActivities.map((activity) => (
                            <ActivityToggleButton
                                key={activity}
                                activity={activity}
                                label={activityLabels[activity] ?? activity}
                                isSelected={true}
                                onToggle={toggleActivity}
                            />
                        ))}

                        <div className={'flex items-center gap-2'}>
                            <Input
                                id={'customActivity'}
                                variant={'pill'}
                                placeholder={t(checkInLocales.activities.placeholder)}
                                value={customActivity}
                                onChange={(e) => setCustomActivity(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault()
                                        addCustomActivity()
                                    }
                                }}
                                className={'w-32'}
                                type={'text'}
                            />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
