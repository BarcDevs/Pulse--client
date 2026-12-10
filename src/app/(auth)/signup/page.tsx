'use client'

import { useEffect, useState } from 'react'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

import { AuthCard } from '@/components/auth/AuthCard'
import { GoogleLoginButton } from '@/components/auth/forms/GoogleLoginButton'
import { AuthForm } from '@/components/form/AuthForm'

import { useGetMe } from '@/hooks/queries/useGetMe'
import { useAuthHandlers } from '@/hooks/useAuthHandlers'

import { LEGAL_VERSIONS } from '@/constants/legal'
import { ROUTES } from '@/constants/routes'

import { authLocales } from '@/locales/authLocales'
import type { SignupSchema } from '@/validations/forms/signupSchema'

const SignupPage = () => {
    const t = useTranslations()
    const { handleSignup } = useAuthHandlers()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [termsAccepted, setTermsAccepted] = useState(false)
    const [remindersAccepted, setRemindersAccepted] = useState(false)

    const { user } = useGetMe()

    useEffect(() => {
        if (user && !user.isGuest) router.replace(ROUTES.DASHBOARD)
    }, [user, router])

    const handleSignupSuccess = async (
        userData: SignupSchema
    ) => {
        setIsLoading(true)
        setError(null)
        const err = await handleSignup({
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            password: userData.password,
            acceptTerms: userData.acceptTerms,
            acceptReminderEmails: userData.acceptReminderEmails,
            ...LEGAL_VERSIONS
        })
        setError(err)
        setIsLoading(false)
    }

    return (
        <AuthCard
            isCentered
            title={t(authLocales.signup.title)}
            description={t(authLocales.signup.description)}
            className={'w-full max-w-md'}
        >
            <AuthForm
                formType={'signup'}
                onSuccessAction={handleSignupSuccess}
                isLoading={isLoading}
                error={error}
                onAcceptTermsChange={setTermsAccepted}
                onAcceptRemindersChange={setRemindersAccepted}
            />

            <GoogleLoginButton
                legalVersions={LEGAL_VERSIONS}
                acceptReminderEmails={remindersAccepted}
                disabled={!termsAccepted}
            />
        </AuthCard>
    )
}

export default SignupPage
