'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { AuthCard } from '@/components/auth/AuthCard'
import { Button } from '@/components/shared/buttons/Button'

import { unsubscribeReminders } from '@/api/auth'
import { authLocales } from '@/locales/authLocales'

type UnsubscribeRemindersProps = {
    token?: string
}

type Status = 'idle' | 'pending' | 'done' | 'failed'

// The button is a click on purpose: mail scanners open links, and must not
// unsubscribe anyone
export const UnsubscribeReminders = ({
    token
}: UnsubscribeRemindersProps) => {
    const t = useTranslations()
    const [status, setStatus] = useState<Status>('idle')

    const handleClick = async () => {
        if (!token) return
        setStatus('pending')
        try {
            await unsubscribeReminders(token)
            setStatus('done')
        } catch {
            setStatus('failed')
        }
    }

    const message = !token
        ? authLocales.unsubscribe.missing
        : status === 'done'
            ? authLocales.unsubscribe.done
            : status === 'failed'
                ? authLocales.unsubscribe.failed
                : null

    return (
        <AuthCard
            isCentered
            title={t(authLocales.unsubscribe.title)}
            description={t(authLocales.unsubscribe.description)}
            className={'w-full max-w-md'}
        >
            {message && (
                <p
                    role={'status'}
                    className={'mb-4 text-center text-sm'}
                >
                    {t(message)}
                </p>
            )}
            {token && status !== 'done' && (
                <Button
                    type={'button'}
                    size={'xl'}
                    className={'w-full'}
                    disabled={status === 'pending'}
                    onClick={handleClick}
                    data-testid={'unsubscribe-button'}
                >
                    {t(status === 'pending'
                        ? authLocales.unsubscribe.removing
                        : authLocales.unsubscribe.button)}
                </Button>
            )}
        </AuthCard>
    )
}
