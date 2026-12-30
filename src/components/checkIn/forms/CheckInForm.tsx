'use client'

import { useTranslations } from 'next-intl'

import type {
    CheckIn,
    CheckInStats
} from '@/types/checkIn'

import { Button } from '@/components/shared/buttons/Button'

import { useCheckInForm } from '@/hooks/forms/useCheckInForm'
import { useProfile } from '@/hooks/queries/useProfile'

import { useCheckIn } from '@/context/CheckInContext'

import { checkInLocales } from '@/locales/checkInLocales'

import { CheckInActivities } from '../inputs/ActivitySelector'
import { CheckInEnergy } from '../inputs/Energy'
import { CheckInSliders } from '../inputs/Sliders'
import { CheckInJournal } from '../sections/Journal'
import { CheckInMoreDetails } from '../sections/MoreDetails'

type CheckInFormProps = {
    latestCheckIn?: CheckIn | null
    stats?: CheckInStats | null
}

export const CheckInForm = ({
    latestCheckIn = null,
    stats = null
}: CheckInFormProps) => {
    const t = useTranslations()
    const { submitCheckIn } = useCheckIn()
    const { profile } = useProfile()
    const {
        form,
        suggestedActivities,
        isTodayCheckInExists
    } = useCheckInForm({
        latestCheckIn,
        stats,
        timezone: profile?.timezone
    })

    const [mood, pain] = form.watch(['moodScore', 'painLevel'])
    const isReady = mood !== undefined && pain !== undefined
    // Details already saved today stay in view
    const hasDetails = isTodayCheckInExists && !!latestCheckIn && (
        latestCheckIn.energyLevel != null
        || latestCheckIn.activities.length > 0
        || !!latestCheckIn.notes
    )

    const {
        root,
        ...fieldErrors
    } = form.formState.errors
    const errorMessage = Object.values(fieldErrors)
        .map(e => Array.isArray(e)
            ? e[0]?.message
            : (e as { message?: string })?.message
        ).find(Boolean) ?? root?.message

    return (
        <form
            onSubmit={form.handleSubmit(submitCheckIn)}
            className={'space-y-3'}
        >
            <CheckInSliders
                watch={form.watch}
                setValueAction={form.setValue}
            />
            <CheckInMoreDetails defaultOpen={hasDetails}>
                <CheckInEnergy
                    watch={form.watch}
                    setValueAction={form.setValue}
                />
                <CheckInJournal
                    watch={form.watch}
                    setValueAction={form.setValue}
                />
                <CheckInActivities
                    watch={form.watch}
                    setValueAction={form.setValue}
                    suggestedActivities={suggestedActivities}
                />
            </CheckInMoreDetails>
            {errorMessage && (
                <p className={'text-center text-sm text-destructive'}>
                    {errorMessage}
                </p>
            )}
            {!isReady && (
                <p
                    id={'check-in-choose-hint'}
                    className={'text-center text-sm text-muted-foreground'}
                >
                    {t(checkInLocales.chooseHint)}
                </p>
            )}
            <div className={'flex justify-center'}>
                <Button
                    type={'submit'}
                    size={'lg'}
                    disabled={!isReady}
                    aria-describedby={isReady ? undefined : 'check-in-choose-hint'}
                    data-testid={'check-in-submit'}
                >
                    {t(checkInLocales.submitButton)}
                </Button>
            </div>
        </form>
    )
}
