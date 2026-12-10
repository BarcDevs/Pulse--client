import { useTranslations } from 'next-intl'

import { Button } from '@/components/shared/buttons/Button'
import { Icon } from '@/components/shared/ui/Icon'

import { redirectToGoogleAuth } from '@/lib/auth'

import { LEGAL_VERSIONS } from '@/constants/legal'

import { authLocales } from '@/locales/authLocales'

type Props = {
    disabled?: boolean
    acceptReminderEmails?: boolean
}

export const GoogleSignupButton = ({
    disabled = false,
    acceptReminderEmails = false
}: Props) => {
    const t = useTranslations()

    return (
        <Button
            type={'button'}
            variant={'secondary'}
            size={'xl'}
            className={'w-full'}
            disabled={disabled}
            onClick={() => redirectToGoogleAuth(
                null,
                LEGAL_VERSIONS,
                acceptReminderEmails
            )}
            data-testid={'guest-google'}
        >
            <Icon
                name={'social/google'}
                size={20}
                className={'me-2'}
            />
            {t(authLocales.common.continueWithGoogle)}
        </Button>
    )
}
