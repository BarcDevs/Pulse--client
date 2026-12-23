import { useTranslations } from 'next-intl'

import { Button } from '@/components/shared/buttons/Button'

import { startLocales } from '@/locales/startLocales'

type GuestSaveBarProps = {
    disabled: boolean
    onSaveAction: () => void
}

export const GuestSaveBar = ({
    disabled,
    onSaveAction
}: GuestSaveBarProps) => {
    const t = useTranslations()

    return (
        <div className={'sticky bottom-0 mt-auto grid gap-2 border-t border-border bg-card px-4 pt-3 pb-5 text-center shadow-[0_-4px_16px_rgb(26_43_60/0.05)]'}>
            <p className={'text-sm font-medium text-foreground'}>
                {t(startLocales.result.savePrompt)}
            </p>
            <Button
                size={'lg'}
                disabled={disabled}
                onClick={onSaveAction}
                className={'mx-auto w-full max-w-md'}
                data-testid={'guest-save-open'}
            >
                {t(startLocales.result.saveButton)}
            </Button>
        </div>
    )
}
