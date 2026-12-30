import type { UseFormReturn } from 'react-hook-form'

import { CheckInActivities } from '@/components/checkIn/inputs/ActivitySelector'
import { CheckInMoreDetails } from '@/components/checkIn/sections/MoreDetails'
import { Card } from '@/components/shared/cards/Card'

import type { ScoreField } from '@/hooks/useChosenScores'

import type { CheckInSchema } from '@/validations/forms/checkInSchema'

import { GuestJournalField } from './GuestJournalField'
import { GuestScoreSliders } from './GuestScoreSliders'

type GuestMoreDetailsProps = {
    form: UseFormReturn<CheckInSchema>
    scores: Record<ScoreField, number | null>
    disabled: boolean
    onScoreChange: (field: ScoreField, value: number) => void
}

export const GuestMoreDetails = ({
    form,
    scores,
    disabled,
    onScoreChange
}: GuestMoreDetailsProps) => (
    <CheckInMoreDetails>
        <Card className={'gap-5.5 p-5 md:p-7'}>
            <GuestScoreSliders
                fields={['energyLevel']}
                scores={scores}
                disabled={disabled}
                onChange={onScoreChange}
            />
            <GuestJournalField
                value={form.watch('notes') ?? ''}
                disabled={disabled}
                onChange={(value) => form.setValue('notes', value)}
            />
        </Card>
        <CheckInActivities
            watch={form.watch}
            setValueAction={form.setValue}
        />
    </CheckInMoreDetails>
)
