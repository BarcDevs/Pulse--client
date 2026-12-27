import { readFileSync } from 'fs'
import path from 'path'

export const readSource = (relativePath: string) => readFileSync(
    path.resolve(
        __dirname,
        '../../..',
        relativePath
    ),
    'utf8'
)

const globalsCss = readSource('src/styles/globals.css')
const rootBlock = globalsCss.slice(
    globalsCss.indexOf(':root {'),
    globalsCss.indexOf('.dark {')
)

export const token = (name: string): string => {
    const match = rootBlock.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`))
    if (!match) throw new Error(`Token --${name} not found in :root`)
    return match[1]
}

export const toRgb = (hex: string): [number, number, number] => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16)
]

const luminance = (hex: string): number => {
    const [r, g, b] = toRgb(hex).map(channel => {
        const value = channel / 255
        return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const contrast = (foreground: string, background: string): number => {
    const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
    return (lighter + 0.05) / (darker + 0.05)
}
