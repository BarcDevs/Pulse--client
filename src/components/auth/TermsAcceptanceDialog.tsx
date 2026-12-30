'use client'

import {
    useCallback,
    useState
} from 'react'

import { useTranslations } from 'next-intl'

import { toast } from 'sonner'

import { useQueryClient } from '@tanstack/react-query'

import { ConsentCheckbox } from '@/components/auth/ConsentCheckbox'
import { BaseDialog } from '@/components/shared/BaseDialog'
import { Button } from '@/components/shared/buttons/Button'
import { TextButton } from '@/components/shared/buttons/TextButton'

import {
    TERMS_REQUIRED_TOAST_ID,
    useTermsRequiredNotice
} from '@/hooks/ui/useTermsRequiredNotice'

import {
    CONSENT_RECORDED_SINCE,
    LEGAL_VERSIONS
} from '@/constants/legal'

import { useAuth } from '@/context/AuthContext'

import { acceptTerms } from '@/api/auth'
import { authLocales } from '@/locales/authLocales'

// Accounts that have not accepted can look around. This opens from the link in
// the notice shown when one of their actions is refused, and can be closed
export const TermsAcceptanceDialog = () => {
    const t = useTranslations()
    const { user, setUser } = useAuth()
    const [termsChecked, setTermsChecked] = useState(false)
    const [remindersChecked, setRemindersChecked] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [failed, setFailed] = useState(false)

    const queryClient = useQueryClient()
    const [isRequested, setIsRequested] = useState(false)
    const openPopup = useCallback(() => setIsRequested(true), [])
    useTermsRequiredNotice(openPopup)

    const isOpen = isRequested
        && Boolean(user?.needsTermsAcceptance)
        && !user?.isGuest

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
            toast.dismiss(TERMS_REQUIRED_TOAST_ID)
            // Whatever was refused until now has to load again
            void queryClient.invalidateQueries()
        } catch {
            setFailed(true)
        }
        setIsSaving(false)
    }

    return (
        <BaseDialog
            open={isOpen}
            onOpenChangeAction={setIsRequested}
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
                onClick={() => setIsRequested(false)}
                className={'min-h-11 w-full'}
            >
                {t(authLocales.termsGate.close)}
            </TextButton>
        </BaseDialog>
    )
}
