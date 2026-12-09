import { AccessibilitySettings } from '@/types/accessibility'

import {
    ACCESSIBILITY_BASE_TEXT_PERCENT,
    ACCESSIBILITY_CLASS_NAMES,
    ACCESSIBILITY_GRAYSCALE_FILTER,
    ACCESSIBILITY_HIGH_CONTRAST_FILTER,
    ACCESSIBILITY_TEXT_STEP_PERCENT
} from '@/constants/accessibility'

export const applyAccessibilitySettings = (
    root: HTMLElement,
    settings: AccessibilitySettings
): void => {
    const filters = [
        settings.highContrast && ACCESSIBILITY_HIGH_CONTRAST_FILTER,
        settings.grayscale && ACCESSIBILITY_GRAYSCALE_FILTER
    ].filter(Boolean)

    root.style.fontSize = settings.textStep > 0
        ? `${ACCESSIBILITY_BASE_TEXT_PERCENT + settings.textStep * ACCESSIBILITY_TEXT_STEP_PERCENT}%`
        : ''
    root.style.filter = filters.join(' ')
    root.classList.toggle(ACCESSIBILITY_CLASS_NAMES.highContrast, settings.highContrast)
    root.classList.toggle(ACCESSIBILITY_CLASS_NAMES.highlightLinks, settings.highlightLinks)
    root.classList.toggle(ACCESSIBILITY_CLASS_NAMES.stopAnimations, settings.stopAnimations)
}
