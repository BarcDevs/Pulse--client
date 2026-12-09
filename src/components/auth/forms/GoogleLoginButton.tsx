'use client'

import { useTranslations } from 'next-intl'

import { Button } from '@/components/shared/buttons/Button'
import { Icon } from '@/components/shared/ui/Icon'

import { redirectToGoogleAuth } from '@/lib/auth'

import { authLocales } from '@/locales/authLocales'

type Props = {
    redirect?: string | null
    termsVersion?: string
    disabled?: boolean
}

export const GoogleLoginButton = ({
    redirect,
    termsVersion,
    disabled = false
}: Props) => {
    const t = useTranslations()

    const handleClick = async () => {
        await redirectToGoogleAuth(redirect, termsVersion)
    }

    return (
        <>
            <div className={'relative my-6'}>
                <div className={'absolute inset-0 flex--center'}>
                    <div className={'w-full border-t'}/>
                </div>
                <div className={'relative flex justify-center text-xs uppercase'}>
                    <p className={'bg-background px-2 text-muted-foreground'}>
                        {t(authLocales.common.orContinueWith)}
                    </p>
                </div>
            </div>

            <Button
                type={'button'}
                variant={'secondary'}
                size={'xl'}
                className={'w-full mb-6'}
                disabled={disabled}
                onClick={handleClick}
            >
                <Icon
                    name={'social/google'}
                    size={20}
                    className={'me-2'}
                />
                {t(authLocales.common.continueWithGoogle)}
            </Button>
        </>
    )
}
