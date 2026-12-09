import {
    describe,
    expect,
    it
} from 'vitest'

import { applyAccessibilitySettings } from '@/lib/accessibility/applyAccessibilitySettings'

import { DEFAULT_ACCESSIBILITY_SETTINGS } from '@/constants/accessibility'

describe('applyAccessibilitySettings', () => {
    it('scales text and combines filters', () => {
        const root = document.createElement('html')

        applyAccessibilitySettings(root, {
            ...DEFAULT_ACCESSIBILITY_SETTINGS,
            textStep: 2,
            highContrast: true,
            grayscale: true
        })

        expect(root.classList.contains('a11y-high-contrast')).toBe(true)
        expect(root.style.fontSize).toBe('120%')
        expect(root.style.filter).toBe('contrast(1.4) grayscale(1)')
    })

    it('toggles the link and animation classes', () => {
        const root = document.createElement('html')

        applyAccessibilitySettings(root, {
            ...DEFAULT_ACCESSIBILITY_SETTINGS,
            highlightLinks: true,
            stopAnimations: true
        })

        expect(root.classList.contains('a11y-highlight-links')).toBe(true)
        expect(root.classList.contains('a11y-stop-animations')).toBe(true)
    })

    it('restores defaults', () => {
        const root = document.createElement('html')

        applyAccessibilitySettings(root, { ...DEFAULT_ACCESSIBILITY_SETTINGS, textStep: 3 })
        applyAccessibilitySettings(root, DEFAULT_ACCESSIBILITY_SETTINGS)

        expect(root.style.fontSize).toBe('')
        expect(root.style.filter).toBe('')
    })
})
