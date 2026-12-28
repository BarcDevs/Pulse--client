'use client'

import { useEffect } from 'react'

import { useTranslations } from 'next-intl'

import { toast } from 'sonner'

import { TextButton } from '@/components/shared/buttons/TextButton'

import { authState } from '@/lib/auth'

import { useAuth } from '@/context/AuthContext'

import { authLocales } from '@/locales/authLocales'

export const TERMS_REQUIRED_TOAST_ID = 'terms-required'

// The server refused an action because the terms are not accepted, so this tab
// may still believe they were. Flag the user and offer the way to the popup
export const useTermsRequiredNotice = (openPopup: () => void) => {
    const t = useTranslations()
    const { user, setUser } = useAuth()

    useEffect(() => {
        authState.onTermsRequired = () => {
            if (user && !user.needsTermsAcceptance)
                setUser({ ...user, needsTermsAcceptance: true })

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
    }, [user, setUser, openPopup, t])
}
