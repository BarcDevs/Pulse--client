'use client'

import {
    useCallback,
    useState
} from 'react'

import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'

import { toast } from 'sonner'

import { useQueryClient } from '@tanstack/react-query'

import { ConsentCheckbox } from '@/components/auth/ConsentCheckbox'
import { TermsRequiredBanner } from '@/components/auth/TermsRequiredBanner'
import { DeactivateSection } from '@/components/settings/sections/DeactivateSection'
import { BaseDialog } from '@/components/shared/BaseDialog'
import { Button } from '@/components/shared/buttons/Button'
import { TextButton } from '@/components/shared/buttons/TextButton'

import { useLogout } from '@/hooks/mutations/useLogout'
import {
    TERMS_REQUIRED_TOAST_ID,
    useTermsRequiredNotice
} from '@/hooks/ui/useTermsRequiredNotice'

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

    const queryClient = useQueryClient()
    // A legal page whose reader asked for the popup anyway
    const [openedOnPath, setOpenedOnPath] = useState<string | null>(null)
    const openPopup = useCallback(
        () => setOpenedOnPath(pathname),
        [pathname]
    )
    useTermsRequiredNotice(openPopup)

    const isRequired = Boolean(user?.needsTermsAcceptance)
        && !user?.isGuest
    const isOnLegalPage =
        LEGAL_PATHS.some((path) => pathname.startsWith(path))
    const isOpen = isRequired
        && (!isOnLegalPage || openedOnPath === pathname)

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

    if (isRequired && !isOpen)
        return <TermsRequiredBanner onOpenAction={openPopup}/>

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
            {isRequired && <DeactivateSection/>}
        </BaseDialog>
    )
}
