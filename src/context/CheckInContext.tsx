'use client'

import {
    createContext,
    useContext,
    useState
} from 'react'

import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'

import { he } from 'date-fns/locale'
import { toast } from 'sonner'

import { useQueryClient } from '@tanstack/react-query'

import type { CheckIn, CheckInInsight } from '@/types/checkIn'
import { ContextProps } from '@/types/react'

import { InsightDialog } from '@/components/checkIn/InsightDialog'

import { useProfile } from '@/hooks/queries/useProfile'
import { useRefuseUntilTermsAccepted } from '@/hooks/ui/useRefuseUntilTermsAccepted'
import { useCheckInInsightsPolling } from '@/hooks/useCheckInInsightsPolling'

import { applyOptimisticCheckIn } from '@/lib/checkIn/optimisticCheckIn'
import { getInsightToastStyle } from '@/lib/insights/getInsightTypeStyle'
import { getDisplayInsights } from '@/lib/insights/getLatestInsights'

import { checkInQueryKeys } from '@/constants/queryKeys'
import { ROUTES } from '@/constants/routes'
import { secondInMs } from '@/constants/time'

import { timings } from '@/config/timings'

import { handleCheckInSubmit } from '@/handlers/actions/checkIn'

import { checkInLocales } from '@/locales/checkInLocales'
import { globalLocales } from '@/locales/globalLocales'
import { CheckInSchema } from '@/validations/forms/checkInSchema'

type CheckInContextType = {
    isPending: boolean
    isSubmitted: boolean
    hasSavedCheckIn: boolean
    submitCheckIn: (data: CheckInSchema) => void
    showInsights: (insights: CheckInInsight[]) => void
}

const CheckInContext =
    createContext<CheckInContextType | null>(null)

export const CheckInProvider = ({
    children
}: ContextProps) => {
    const router = useRouter()
    const queryClient = useQueryClient()
    const t = useTranslations()
    const locale = useLocale()
    const { profile } = useProfile()
    const dateFnsLocale = locale === 'he-IL' ? he : undefined
    const refuseUntilAccepted = useRefuseUntilTermsAccepted()
    const [isPending, setIsPending] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [hasSavedCheckIn, setHasSavedCheckIn] = useState(false)
    const [openInsights, setOpenInsights] =
        useState<CheckInInsight[]>([])
    const [pollingCheckInId, setPollingCheckInId] =
        useState<string | null>(null)

    const showInsightToasts = (checkIn: CheckIn) => {
        checkIn.insights?.forEach((insight) => {
            toast(insight.title, {
                description: insight.content,
                duration: timings.INSIGHT_TOAST_DURATION,
                style: getInsightToastStyle(insight.type),
                action: {
                    label: t(checkInLocales.insightToast.showInFull),
                    onClick: () => setOpenInsights(getDisplayInsights(checkIn.insights))
                }
            })
        })
    }

    const invalidateCheckIns = () => {
        void queryClient.invalidateQueries({
            queryKey: checkInQueryKeys.all
        })
    }

    useCheckInInsightsPolling({
        checkInId: pollingCheckInId,
        onReady: (checkIn) => {
            showInsightToasts(checkIn)
            invalidateCheckIns()
        },
        onStop: () => setPollingCheckInId(null)
    })

    const runSubmit = async (
        data: CheckInSchema,
        onRollback: () => void,
        onReapply: () => () => void
    ) => {
        try {
            const checkIn = await handleCheckInSubmit(data)
            setHasSavedCheckIn(true)
            toast.success(t(checkInLocales.savedMessage))
            if (checkIn.insightsStatus === 'pending') {
                setPollingCheckInId(checkIn.id)
            } else {
                showInsightToasts(checkIn)
            }
            invalidateCheckIns()
        } catch {
            onRollback()
            toast.error(t(checkInLocales.submitError), {
                action: {
                    label: t(globalLocales.shared.retry),
                    onClick: () => {
                        setIsPending(true)
                        const newRollback = onReapply()
                        void runSubmit(
                            data,
                            newRollback,
                            onReapply
                        )
                    }
                },
                duration: 5 * secondInMs
            })
        } finally {
            setIsPending(false)
            setIsSubmitted(false)
        }
    }

    const submitCheckIn = (data: CheckInSchema) => {
        if (refuseUntilAccepted()) return

        const applyOptimistic = applyOptimisticCheckIn(
            queryClient,
            data,
            dateFnsLocale,
            profile?.timezone
        )
        const rollback = applyOptimistic()

        setHasSavedCheckIn(false)
        setIsPending(true)
        setIsSubmitted(true)
        router.push(ROUTES.PROGRESS)
        void runSubmit(
            data,
            rollback,
            applyOptimistic
        )
    }

    const value: CheckInContextType = {
        isPending,
        isSubmitted,
        hasSavedCheckIn,
        submitCheckIn,
        showInsights: setOpenInsights
    }

    return (
        <CheckInContext.Provider value={value}>
            {children}
            <InsightDialog
                insights={openInsights}
                onOpenChangeAction={() => setOpenInsights([])}
            />
        </CheckInContext.Provider>
    )
}

export const useCheckIn = () => {
    const context = useContext(CheckInContext)
    if (!context) {
        throw new Error(
            'useCheckIn must be used within CheckInProvider'
        )
    }
    return context
}
