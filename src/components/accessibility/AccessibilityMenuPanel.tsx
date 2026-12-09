import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { AccessibilityToggleKey } from '@/types/accessibility'

import { AccessibilityTextSize } from '@/components/accessibility/AccessibilityTextSize'
import { AccessibilityToggleRow } from '@/components/accessibility/AccessibilityToggleRow'
import { Button } from '@/components/shared/buttons/Button'

import { useAccessibilitySettings } from '@/hooks/accessibility/useAccessibilitySettings'

import { ROUTES } from '@/constants/routes'

import { accessibilityLocales } from '@/locales/accessibilityLocales'

const TOGGLES: { key: AccessibilityToggleKey, labelKey: string }[] = [
    { key: 'highContrast', labelKey: accessibilityLocales.menu.highContrast },
    { key: 'grayscale', labelKey: accessibilityLocales.menu.grayscale },
    { key: 'highlightLinks', labelKey: accessibilityLocales.menu.highlightLinks },
    { key: 'stopAnimations', labelKey: accessibilityLocales.menu.stopAnimations }
]

export const AccessibilityMenuPanel = () => {
    const t = useTranslations()
    const {
        settings,
        toggle,
        changeTextStep,
        reset
    } = useAccessibilitySettings()

    return (
        <div className={'flex flex-col gap-4'}>
            <AccessibilityTextSize
                textStep={settings.textStep}
                onChangeAction={changeTextStep}
            />
            {TOGGLES.map(({ key, labelKey }) => (
                <AccessibilityToggleRow
                    key={key}
                    label={t(labelKey)}
                    checked={settings[key]}
                    onToggleAction={() => toggle(key)}
                />
            ))}
            <Button
                type={'button'}
                variant={'secondary'}
                size={'sm'}
                onClick={reset}
            >
                {t(accessibilityLocales.menu.reset)}
            </Button>
            <Link
                href={ROUTES.ACCESSIBILITY}
                className={'text-center text-sm font-medium text-primary underline'}
            >
                {t(accessibilityLocales.menu.statement)}
            </Link>
        </div>
    )
}
