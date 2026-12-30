'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

import { Loader2 } from 'lucide-react'

import { useQueryClient } from '@tanstack/react-query'

import { LegalNotice } from '@/components/auth/LegalNotice'
import { Button } from '@/components/shared/buttons/Button'
import { Card } from '@/components/shared/cards/Card'

import { useCheckInForm } from '@/hooks/forms/useCheckInForm'
import {
    type ScoreField,
    useChosenScores
} from '@/hooks/useChosenScores'
import { useStartFunnelEvents } from '@/hooks/useStartFunnelEvents'

import {
    isForbiddenError,
    isTooManyRequestsError
} from '@/utils/error'

import { checkInQueryKeys } from '@/constants/queryKeys'
import { ROUTES } from '@/constants/routes'

import { handleCheckInSubmit } from '@/handlers/actions/checkIn'

import { startLocales } from '@/locales/startLocales'
import type { CheckInSchema } from '@/validations/forms/checkInSchema'

import { GuestJournalField } from './GuestJournalField'
import { GuestLoginPrompt } from './GuestLoginPrompt'
import { GuestScoreSliders } from './GuestScoreSliders'

type GuestCheckInFormProps = {
    onLimitReachedAction: () => void
}

export const GuestCheckInForm = ({
    onLimitReachedAction
}: GuestCheckInFormProps) => {
    const t = useTranslations()
    const router = useRouter()
    const queryClient = useQueryClient()
    const { form } = useCheckInForm({
        latestCheckIn: null,
        stats: null
    })
    const {
        isReady,
        choose,
        getScore
    } = useChosenScores()
    const isBusy = form.formState.isSubmitting
    const [mood, pain, energy, notes] = form.watch([
        'moodScore',
        'painLevel',
        'energyLevel',
        'notes'
    ])
    const {
        markSliderMoved,
        markSubmitted,
        markSubmitFailed
    } = useStartFunnelEvents()

    const setScore = (
        field: ScoreField,
        value: number
    ) => {
        markSliderMoved()
        choose(field)
        form.setValue(field, value)
    }

    const submit = async (data: CheckInSchema) => {
        markSubmitted()
        try {
            await handleCheckInSubmit({
                ...data,
                energyLevel: getScore('energyLevel', data.energyLevel) ?? undefined
            })
            // A second check-in in the same visit must not show the first one
            await queryClient.invalidateQueries({
                queryKey: checkInQueryKeys.all
            })
            router.push(ROUTES.START_RESULT)
        } catch (error) {
            markSubmitFailed()
            if (isForbiddenError(error)) {
                onLimitReachedAction()
                return
            }
            form.setError('root', {
                message: t(
                    isTooManyRequestsError(error)
                        ? startLocales.checkInRateLimited
                        : startLocales.save.error
                )
            })
        }
    }

    return (
        <form
            onSubmit={form.handleSubmit(submit)}
            className={'flex flex-col gap-4'}
        >
            <Card
                aria-busy={isBusy}
                className={'gap-5.5 p-5 md:p-7'}
            >
                <GuestScoreSliders
                    scores={{
                        moodScore: getScore('moodScore', mood),
                        painLevel: getScore('painLevel', pain),
                        energyLevel: getScore('energyLevel', energy)
                    }}
                    disabled={isBusy}
                    onChange={setScore}
                />
                <GuestJournalField
                    value={notes ?? ''}
                    disabled={isBusy}
                    onChange={(value) => form.setValue('notes', value)}
                />
            </Card>
            {form.formState.errors.root && (
                <p className={'text-center text-sm text-destructive'}>
                    {form.formState.errors.root.message}
                </p>
            )}
            {!isReady && (
                <p
                    id={'guest-choose-hint'}
                    className={'text-center text-sm text-muted-foreground'}
                >
                    {t(startLocales.chooseHint)}
                </p>
            )}
            <Button
                type={'submit'}
                size={'lg'}
                disabled={isBusy || !isReady}
                aria-busy={isBusy}
                aria-describedby={isReady ? undefined : 'guest-choose-hint'}
                className={'w-full'}
                data-testid={'guest-check-in-submit'}
            >
                {isBusy && <Loader2 className={'size-4.5 animate-spin'}/>}
                {t(startLocales.submitButton)}
            </Button>
            <LegalNotice textKey={startLocales.aiNotice}/>
            <p className={'text-center text-xs text-muted-foreground'}>
                {t(startLocales.footNote)}
            </p>
            <GuestLoginPrompt/>
        </form>
    )
}
