'use client'

import { useEffect } from 'react'

import { applyAccessibilitySettings } from '@/lib/accessibility/applyAccessibilitySettings'

import { loadAccessibilitySettings } from '@/utils/accessibilityStorage'

// Applies the saved settings on every page, whether or not it shows the menu
export const AccessibilitySettingsLoader = () => {
    useEffect(() => {
        applyAccessibilitySettings(document.documentElement, loadAccessibilitySettings())
    }, [])

    return null
}
