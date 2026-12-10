import { useTranslations } from 'next-intl'

import { Minus, Plus } from 'lucide-react'

import { IconButton } from '@/components/shared/buttons/IconButton'

import { ACCESSIBILITY_MAX_TEXT_STEP } from '@/constants/accessibility'

import { accessibilityLocales } from '@/locales/accessibilityLocales'

type AccessibilityTextSizeProps = {
    textStep: number
    onChangeAction: (delta: number) => void
}

export const AccessibilityTextSize = ({
    textStep,
    onChangeAction
}: AccessibilityTextSizeProps) => {
    const t = useTranslations()

    return (
        <div className={'flex items-center justify-between gap-3'}>
            <span className={'text-sm font-medium'}>
                {t(accessibilityLocales.menu.textSize)}
            </span>
            <div className={'flex items-center gap-2'}>
                <IconButton
                    type={'button'}
                    outlined
                    disabled={textStep === 0}
                    aria-label={t(accessibilityLocales.menu.decreaseText)}
                    onClick={() => onChangeAction(-1)}
                >
                    <Minus aria-hidden={'true'}/>
                </IconButton>
                <IconButton
                    type={'button'}
                    outlined
                    disabled={textStep === ACCESSIBILITY_MAX_TEXT_STEP}
                    aria-label={t(accessibilityLocales.menu.increaseText)}
                    onClick={() => onChangeAction(1)}
                >
                    <Plus aria-hidden={'true'}/>
                </IconButton>
            </div>
        </div>
    )
}
