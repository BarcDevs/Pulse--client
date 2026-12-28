'use client'

import { useTranslations } from 'next-intl'

import { TextButton } from '@/components/shared/buttons/TextButton'

import { authLocales } from '@/locales/authLocales'

type TermsRequiredBannerProps = {
    onOpenAction: () => void
}

// Shown on the legal pages, where the popup stays closed so they can be read
export const TermsRequiredBanner = ({
    onOpenAction
}: TermsRequiredBannerProps) => {
    const t = useTranslations()

    return (
        <div className={'fixed inset-x-0 bottom-0 z-40 flex flex-wrap items-center justify-center gap-x-3 border-t bg-background p-3 text-sm'}>
            <span>{t(authLocales.termsGate.required)}</span>
            <TextButton
                type={'button'}
                onClick={onOpenAction}
                className={'underline'}
            >
                {t(authLocales.termsGate.open)}
            </TextButton>
        </div>
    )
}
