'use client'

import { useEffect } from 'react'

import { useTranslations } from 'next-intl'

import { toast } from 'sonner'

import { useQueryClient } from '@tanstack/react-query'

import { TextButton } from '@/components/shared/buttons/TextButton'

import { authState } from '@/lib/auth'

import { authQueryKeys } from '@/constants/queryKeys'

import { useAuth } from '@/context/AuthContext'

import { authLocales } from '@/locales/authLocales'

export const TERMS_REQUIRED_TOAST_ID = 'terms-required'

// The server refused an action because the terms are not accepted while this
// tab believes they were. A user already flagged has the popup, so no notice
export const useTermsRequiredNotice = (openPopup: () => void) => {
    const t = useTranslations()
    const queryClient = useQueryClient()
    const { user } = useAuth()

    useEffect(() => {
        authState.onTermsRequired = () => {
            if (!user || user.needsTermsAcceptance) return

            // The answer flags the user, which opens the popup
            void queryClient.invalidateQueries({
                queryKey: authQueryKeys.getMe
            })
            toast.error(t(authLocales.termsGate.required), {
                id: TERMS_REQUIRED_TOAST_ID,
                description: (
                    <TextButton
                        type={'button'}
                        onClick={openPopup}
                        className={'h-auto p-0 underline'}
                    >
                        {t(authLocales.termsGate.open)}
                    </TextButton>
                )
            })
        }

        return () => void (authState.onTermsRequired = null)
    }, [user, queryClient, openPopup, t])
}
