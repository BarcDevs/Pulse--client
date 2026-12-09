export type AccessibilitySettings = {
    textStep: number
    highContrast: boolean
    grayscale: boolean
    highlightLinks: boolean
    stopAnimations: boolean
}

export type AccessibilityToggleKey = Exclude<keyof AccessibilitySettings, 'textStep'>
