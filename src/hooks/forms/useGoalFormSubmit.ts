import { useTranslations } from 'next-intl'

import { Goal } from '@/types/goals'

import { useRefuseUntilTermsAccepted } from '@/hooks/ui/useRefuseUntilTermsAccepted'

import { useGoalsContext } from '@/context/GoalsContext'

import { authLocales } from '@/locales/authLocales'
import { GoalSchema } from '@/validations/forms/goalSchema'

type UseGoalFormSubmitProps = {
    goal?: Goal
    onSuccessAction?: () => void
}

export const useGoalFormSubmit = ({
    goal,
    onSuccessAction
}: UseGoalFormSubmitProps) => {
    const { addGoal, updateGoal } = useGoalsContext()
    const isUpdate = Boolean(goal)
    const refuseUntilAccepted = useRefuseUntilTermsAccepted()
    const t = useTranslations()

    const handleSubmit = (
        data: GoalSchema
    ): Promise<void> => {
        // Rejecting keeps the form open and filled
        if (refuseUntilAccepted())
            return Promise.reject(new Error(t(authLocales.termsGate.required)))

        if (isUpdate && goal) {
            updateGoal(goal.id, data)
        } else {
            addGoal(data)
        }
        onSuccessAction?.()
        return Promise.resolve()
    }

    return { handleSubmit }
}
