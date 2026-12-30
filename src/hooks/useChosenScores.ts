import { useState } from 'react'

export type ScoreField = 'moodScore' | 'painLevel' | 'energyLevel'

// Which scores the guest picked: the form holds a default for the rest, which
// must not be shown, sent or drawn as their answer
export const useChosenScores = () => {
    const [chosen, setChosen] = useState<ScoreField[]>([])

    const choose = (field: ScoreField) =>
        setChosen(fields => fields.includes(field) ? fields : [...fields, field])

    const getScore = (field: ScoreField, value: number | undefined) =>
        chosen.includes(field) ? value ?? null : null

    return {
        // The server requires these two, so submit waits for both
        isReady: chosen.includes('moodScore') && chosen.includes('painLevel'),
        choose,
        getScore
    }
}
