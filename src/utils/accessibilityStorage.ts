import { AccessibilitySettings } from '@/types/accessibility'

import {
    ACCESSIBILITY_MAX_TEXT_STEP,
    ACCESSIBILITY_STORAGE_KEY,
    DEFAULT_ACCESSIBILITY_SETTINGS
} from '@/constants/accessibility'

export const loadAccessibilitySettings = (): AccessibilitySettings => {
    try {
        const stored = localStorage.getItem(ACCESSIBILITY_STORAGE_KEY)

        if (!stored) {
            return DEFAULT_ACCESSIBILITY_SETTINGS
        }

        const parsed = JSON.parse(stored) as Partial<AccessibilitySettings>
        const textStep = Number(parsed.textStep)

        return {
            textStep: Number.isInteger(textStep)
                ? Math.min(Math.max(textStep, 0), ACCESSIBILITY_MAX_TEXT_STEP)
                : DEFAULT_ACCESSIBILITY_SETTINGS.textStep,
            highContrast: parsed.highContrast === true,
            grayscale: parsed.grayscale === true,
            highlightLinks: parsed.highlightLinks === true,
            stopAnimations: parsed.stopAnimations === true
        }
    } catch {
        return DEFAULT_ACCESSIBILITY_SETTINGS
    }
}

export const saveAccessibilitySettings = (settings: AccessibilitySettings): void => {
    try {
        localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(settings))
    } catch {
        // localStorage unavailable - the choice lasts until the page closes
    }
}
