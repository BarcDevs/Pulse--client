import {
    useCallback,
    useState
} from 'react'

import {
    AccessibilitySettings,
    AccessibilityToggleKey
} from '@/types/accessibility'

import { applyAccessibilitySettings } from '@/lib/accessibility/applyAccessibilitySettings'

import {
    loadAccessibilitySettings,
    saveAccessibilitySettings
} from '@/utils/accessibilityStorage'

import {
    ACCESSIBILITY_MAX_TEXT_STEP,
    DEFAULT_ACCESSIBILITY_SETTINGS
} from '@/constants/accessibility'

export const useAccessibilitySettings = () => {
    const [settings, setSettings] = useState<AccessibilitySettings>(loadAccessibilitySettings)

    const update = useCallback((next: AccessibilitySettings) => {
        setSettings(next)
        applyAccessibilitySettings(document.documentElement, next)
        saveAccessibilitySettings(next)
    }, [])

    const toggle = (key: AccessibilityToggleKey) =>
        update({ ...settings, [key]: !settings[key] })

    const changeTextStep = (delta: number) =>
        update({
            ...settings,
            textStep: Math.min(Math.max(settings.textStep + delta, 0), ACCESSIBILITY_MAX_TEXT_STEP)
        })

    const reset = () => update(DEFAULT_ACCESSIBILITY_SETTINGS)

    return {
        settings,
        toggle,
        changeTextStep,
        reset
    }
}
