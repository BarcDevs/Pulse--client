import { readFileSync } from 'fs'
import path from 'path'
import {
    describe,
    expect,
    it
} from 'vitest'

import { render, screen } from '@testing-library/react'

import { Button } from '@/components/shared/buttons/Button'

const WCAG_AA_TEXT = 4.5
const WHITE_LUMINANCE = 1
const TEXT_COLOR_CLASS = /\btext-(primary-gradient-(?:start|end))\b/

const globalsCss = readFileSync(
    path.resolve(__dirname, '../../../../styles/globals.css'),
    'utf8'
)

const cssVariableHex = (name: string) =>
    new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`).exec(globalsCss)?.[1]

const channelLuminance = (channel: number) => {
    const value = channel / 255

    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((start) =>
        channelLuminance(parseInt(hex.slice(start, start + 2), 16)))

    return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrastOnWhite = (hex: string) =>
    (WHITE_LUMINANCE + 0.05) / (luminance(hex) + 0.05)

describe('Button onGradient contrast', () => {
    it('uses a text color that passes WCAG AA on its white background', () => {
        render(<Button variant={'onGradient'}>{'Sign in'}</Button>)

        const textClass = TEXT_COLOR_CLASS.exec(screen.getByRole('button').className)?.[1]
        const hex = cssVariableHex(textClass ?? '')

        expect(hex).toBeDefined()
        expect(contrastOnWhite(hex!)).toBeGreaterThanOrEqual(WCAG_AA_TEXT)
    })
})
