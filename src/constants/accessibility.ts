import { AccessibilitySettings } from '@/types/accessibility'

export const ACCESSIBILITY_STORAGE_KEY = 'pulse:accessibility'
export const ACCESSIBILITY_MAX_TEXT_STEP = 4
export const ACCESSIBILITY_TEXT_STEP_PERCENT = 10
export const ACCESSIBILITY_BASE_TEXT_PERCENT = 100
export const ACCESSIBILITY_HIGH_CONTRAST_FILTER = 'contrast(1.4)'
export const ACCESSIBILITY_GRAYSCALE_FILTER = 'grayscale(1)'
export const MAIN_CONTENT_ID = 'main-content'

export const ACCESSIBILITY_CLASS_NAMES = {
    highContrast: 'a11y-high-contrast',
    highlightLinks: 'a11y-highlight-links',
    stopAnimations: 'a11y-stop-animations'
} as const

export const DEFAULT_ACCESSIBILITY_SETTINGS: AccessibilitySettings = {
    textStep: 0,
    highContrast: false,
    grayscale: false,
    highlightLinks: false,
    stopAnimations: false
}
