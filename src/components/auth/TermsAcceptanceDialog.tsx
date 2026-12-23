'use client'

import { useState } from 'react'

import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'

import { ConsentCheckbox } from '@/components/auth/ConsentCheckbox'
import { BaseDialog } from '@/components/shared/BaseDialog'
import { Button } from '@/components/shared/buttons/Button'
import { TextButton } from '@/components/shared/buttons/TextButton'

import { useLogout } from '@/hooks/mutations/useLogout'

import {
    CONSENT_RECORDED_SINCE,
    LEGAL_VERSIONS
} from '@/constants/legal'
import { ROUTES } from '@/constants/routes'

import { useAuth } from '@/context/AuthContext'

import { acceptTerms } from '@/api/auth'
import { authLocales } from '@/locales/authLocales'

const LEGAL_PATHS = [
    ROUTES.PRIVACY,
    ROUTES.TERMS,
    ROUTES.ACCESSIBILITY
]

// Accounts made before consent was recorded, and Google sign-ups from the
// login page, must accept before they go on. The legal pages stay readable
export const TermsAcceptanceDialog = () => {
    const t = useTranslations()
    const pathname = usePathname()
    const { user, setUser } = useAuth()
    const { actions } = useLogout()
    const [termsChecked, setTermsChecked] = useState(false)
    const [remindersChecked, setRemindersChecked] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [failed, setFailed] = useState(false)

    const isOpen = Boolean(user?.needsTermsAcceptance)
        && !user?.isGuest
        && !LEGAL_PATHS.some((path) => pathname.startsWith(path))

    const isOlderAccount = Boolean(user)
        && new Date(user!.createdAt) < new Date(CONSENT_RECORDED_SINCE)

    const handleAccept = async () => {
        setIsSaving(true)
        setFailed(false)
        try {
            const { user: updated } = await acceptTerms({
                acceptTerms: true,
                acceptReminderEmails: remindersChecked,
                ...LEGAL_VERSIONS
            })
            setUser(updated)
        } catch {
            setFailed(true)
        }
        setIsSaving(false)
    }

    return (
        <BaseDialog
            open={isOpen}
            onOpenChangeAction={() => undefined}
            title={t(authLocales.termsGate.title)}
            description={t(isOlderAccount
                ? authLocales.termsGate.updatedDescription
                : authLocales.termsGate.newAccountDescription)}
            isCentered={true}
            className={'max-w-md'}
        >
            <ConsentCheckbox
                id={'terms-gate-terms'}
                labelKey={authLocales.signup.acceptTerms}
                checked={termsChecked}
                onCheckedChangeAction={setTermsChecked}
            />
            <ConsentCheckbox
                id={'terms-gate-reminders'}
                labelKey={authLocales.signup.acceptReminderEmails}
                checked={remindersChecked}
                onCheckedChangeAction={setRemindersChecked}
            />
            {failed && (
                <p
                    role={'alert'}
                    className={'text-sm text-destructive'}
                >
                    {t(authLocales.termsGate.failed)}
                </p>
            )}
            <Button
                type={'button'}
                size={'xl'}
                className={'w-full'}
                disabled={!termsChecked || isSaving}
                onClick={handleAccept}
                data-testid={'terms-gate-accept'}
            >
                {t(isSaving
                    ? authLocales.termsGate.accepting
                    : authLocales.termsGate.accept)}
            </Button>
            <TextButton
                type={'button'}
                tone={'muted'}
                onClick={() => actions.logout()}
                className={'min-h-11 w-full'}
            >
                {t(authLocales.termsGate.logout)}
            </TextButton>
        </BaseDialog>
    )
}
