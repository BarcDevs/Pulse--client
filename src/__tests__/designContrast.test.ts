import { readFileSync } from 'fs'
import path from 'path'

import categories from '@/data/forum/categories'

const read = (relativePath: string) => readFileSync(
    path.resolve(
        __dirname,
        '../..',
        relativePath
    ),
    'utf8'
)

const globalsCss = read('src/styles/globals.css')
const rootBlock = globalsCss.slice(
    globalsCss.indexOf(':root {'),
    globalsCss.indexOf('.dark {')
)

const token = (name: string): string => {
    const match = rootBlock.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`))
    if (!match) throw new Error(`Token --${name} not found in :root`)
    return match[1]
}

const toRgb = (hex: string): [number, number, number] => [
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

const contrast = (foreground: string, background: string): number => {
    const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
    return (lighter + 0.05) / (darker + 0.05)
}

const blend = (
    foreground: string,
    background: string,
    alpha: number
): string => {
    const [fg, bg] = [toRgb(foreground), toRgb(background)]
    return '#' + fg
        .map((channel, index) => Math.round(channel * alpha + bg[index] * (1 - alpha)))
        .map(channel => channel.toString(16).padStart(2, '0'))
        .join('')
}

const WHITE = '#ffffff'

describe('light-mode design token contrast (WCAG AA)', () => {
    it('white on the gradient start reaches 3.5:1 (large text)', () => {
        expect(contrast(WHITE, token('primary-gradient-start'))).toBeGreaterThanOrEqual(3.5)
    })

    it('white on the gradient end reaches 4.5:1', () => {
        expect(contrast(WHITE, token('primary-gradient-end'))).toBeGreaterThanOrEqual(4.5)
    })

    it('accent-ai on accent-ai-light reaches 4.5:1', () => {
        expect(contrast(token('accent-ai'), token('accent-ai-light'))).toBeGreaterThanOrEqual(4.5)
    })

    it.each(['background', 'card', 'muted'])('outline on %s reaches 4.5:1', surface => {
        expect(contrast(token('outline'), token(surface))).toBeGreaterThanOrEqual(4.5)
    })

    it('secondary-deep on secondary-light reaches 4.5:1', () => {
        expect(contrast(token('secondary-deep'), token('secondary-light'))).toBeGreaterThanOrEqual(4.5)
    })

    it('muted-foreground on muted reaches 4.5:1', () => {
        expect(contrast(token('muted-foreground'), token('muted'))).toBeGreaterThanOrEqual(4.5)
    })

    it.each(['paused-goal-soft', 'paused-goal-bg'])('paused-goal on %s reaches 4.5:1', surface => {
        expect(contrast(token('paused-goal'), token(surface))).toBeGreaterThanOrEqual(4.5)
    })

    it('white on paused-goal reaches 4.5:1', () => {
        expect(contrast(WHITE, token('paused-goal'))).toBeGreaterThanOrEqual(4.5)
    })

    it('on-secondary on secondary reaches 4.5:1', () => {
        expect(contrast(token('on-secondary'), token('secondary'))).toBeGreaterThanOrEqual(4.5)
    })

    it('on-primary-container on primary-container reaches 4.5:1', () => {
        expect(contrast(token('on-primary-container'), token('primary-container'))).toBeGreaterThanOrEqual(4.5)
    })

    it.each(categories.map(category => [category.key, category.color] as const))(
        'forum category %s text on its background reaches 4.5:1',
        (_key, color) => {
            expect(contrast(color.text, color.bg)).toBeGreaterThanOrEqual(4.5)
        }
    )

    it('TileButton dashed edge (primary at 70% over background) reaches 3:1', () => {
        const tileButton = read('src/components/shared/buttons/TileButton.tsx')
        expect(tileButton).toContain('border-primary/70')
        const edge = blend(token('primary'), token('background'), 0.7)
        expect(contrast(edge, token('background'))).toBeGreaterThanOrEqual(3)
    })
})

describe('light-mode contrast class choices', () => {
    it('inactive tabs do not use text-foreground/60', () => {
        expect(read('src/components/ui/tabs.tsx')).not.toContain('text-foreground/60')
    })

    it('Badge secondary uses text-secondary-deep', () => {
        expect(read('src/components/shared/badges/Badge.tsx')).toContain('bg-secondary-light text-secondary-deep')
    })

    it('CheckInCard uses full white text, a decorative icon and a reduced-motion safe pulse', () => {
        const card = read('src/components/dashboard/cards/CheckInCard.tsx')
        expect(card).toContain('text-white')
        expect(card).not.toContain('text-white/90')
        expect(card).toContain('absolute end-4 top-1/2')
        expect(card).toContain('opacity-30')
        expect(card).toContain('aria-hidden')
        expect(card).toContain('motion-safe:animate-pulse')
    })

    it('Mental category hover uses tertiary-fixed/80', () => {
        expect(read('src/lib/goals/getCategoryColor.ts')).toContain('hover:bg-tertiary-fixed/80')
    })
})
