import categories from '@/data/forum/categories'

import {
    contrast,
    readSource as read,
    token
} from './helpers/contrast'
import { classStrings } from './helpers/sourceClasses'
import {
    blendOver,
    darkVariables,
    isColorValue,
    rawValue,
    rootVariables,
    type Theme,
    themeHex,
    variableForUtility
} from './helpers/themeTokens'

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
        (key, color) => {
            expect(color).toEqual({ bg: `var(--cat-${key}-bg)`, text: `var(--cat-${key}-fg)` })
            expect(contrast(token(`cat-${key}-fg`), token(`cat-${key}-bg`))).toBeGreaterThanOrEqual(4.5)
        }
    )

    it('TileButton dashed edge (primary at 70% over background) reaches 3:1', () => {
        const tileButton = read('src/components/shared/buttons/TileButton.tsx')
        expect(tileButton).toContain('border-primary/70')
        const edge = blendOver(token('primary'), token('background'), 0.7)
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

const THEMES: Theme[] = ['light', 'dark']
const TEXT_RATIO = 4.5
const ICON_RATIO = 3
const COLORED_RATIO = 7
const SMALL_COLORED_RATIO = 9
const SMALL_TEXT_PX = 13
const GOAL_STATUSES = ['active', 'paused', 'completed', 'abandoned']

const themeContrast = (
    text: string,
    surface: string,
    theme: Theme
) =>
    contrast(themeHex(text, theme), themeHex(surface, theme))

describe('dark-mode token set', () => {
    it('gives every colour token of :root a value in .dark', () => {
        const missing = [...rootVariables]
            .filter(([name, value]) => isColorValue(value) && !darkVariables.has(name))
            .map(([name]) => name)

        expect(missing).toEqual([])
    })

    it.each([
        ['foreground', 'background', TEXT_RATIO],
        ['foreground', 'card', TEXT_RATIO],
        ['muted-foreground', 'card', TEXT_RATIO],
        ['primary-deep', 'card', COLORED_RATIO],
        ['secondary-deep', 'card', COLORED_RATIO],
        ['warning-deep', 'card', COLORED_RATIO],
        ['success-deep', 'card', COLORED_RATIO],
        ['destructive-deep', 'card', COLORED_RATIO],
        ['sidebar-accent-foreground', 'sidebar-accent', COLORED_RATIO],
        ['on-tertiary-container', 'tertiary-container', SMALL_COLORED_RATIO],
        ['feedback-support', 'card', ICON_RATIO],
        ['feedback-summary', 'card', ICON_RATIO],
        ['feedback-alert', 'card', ICON_RATIO],
        ['feedback-motivational', 'card', ICON_RATIO]
    ])('%s on %s reaches %s:1 in dark', (text, surface, ratio) => {
        expect(themeContrast(text, surface, 'dark')).toBeGreaterThanOrEqual(ratio)
    })

    it('uses a light purple tertiary container with dark purple text', () => {
        expect(themeHex('tertiary-container', 'dark')).toBe('#f8d8ff')
        expect(themeHex('on-tertiary-container', 'dark')).toBe('#3d2b52')
    })

    it.each(categories.map(category => category.key))(
        'forum chip %s reaches 9:1 in dark',
        key => {
            expect(themeContrast(`cat-${key}-fg`, `cat-${key}-bg`, 'dark'))
                .toBeGreaterThanOrEqual(SMALL_COLORED_RATIO)
        }
    )

    it.each(GOAL_STATUSES)('%s goal text on its soft fill reaches 9:1 in dark', status => {
        expect(themeContrast(`${status}-goal-text`, `${status}-goal-soft`, 'dark'))
            .toBeGreaterThanOrEqual(SMALL_COLORED_RATIO)
    })

    it.each(GOAL_STATUSES)('%s goal count badge is the same light pill in both themes', status => {
        const badge = `${status}-goal-badge`
        const text = `${status}-goal-badge-text`

        expect(themeHex(badge, 'dark')).toBe(themeHex(badge, 'light'))
        expect(themeHex(text, 'dark')).toBe(themeHex(text, 'light'))
        expect(themeContrast(text, badge, 'light')).toBeGreaterThanOrEqual(TEXT_RATIO)
    })

    it.each([
        'src/data/forum/categories.ts',
        'src/lib/wellnessColors.ts',
        'src/lib/goals/tokens.ts'
    ])('%s holds no hex colour', file => {
        expect(read(file).match(/#[0-9a-fA-F]{3,8}\b/g)).toBeNull()
    })
})

const surfaceFor = (name: string): string | undefined => {
    if (name === 'inverse-on-surface') return 'inverse-surface'
    if (name.endsWith('-foreground')) return name.replace(/-foreground$/, '')
    if (name.startsWith('on-')) return name.replace(/^on-/, '').replace(/-variant$/, '')
    return undefined
}

const OWN_SURFACE_PAIRS = [...rootVariables.keys()]
    .map(name => [name, surfaceFor(name)])
    .filter((pair): pair is [string, string] => !!pair[1] && rootVariables.has(pair[1]))

describe.each(THEMES)('%s text tokens on their own surface', theme => {
    it.each(OWN_SURFACE_PAIRS)('%s on %s reaches 4.5:1', (text, surface) => {
        expect(themeContrast(text, surface, theme)).toBeGreaterThanOrEqual(TEXT_RATIO)
    })
})

const NEUTRAL_TEXT = [
    'foreground',
    'card-foreground',
    'popover-foreground',
    'muted-foreground',
    'on-surface',
    'on-surface-variant',
    'on-background',
    'outline',
    'sidebar-foreground',
    'accent-foreground'
]

// Components whose text size is set by their base, not by the class string
const SMALL_TEXT_FILES = [
    'components/shared/badges/Badge.tsx',
    'components/shared/error/notFound/NotFoundContent.tsx',
    'data/forum/categories.ts',
    'lib/goals/tokens.ts'
]

// Their coloured class draws a shape, not text, so the icon ratio applies
const ICON_ONLY_FILES = [
    'components/ui/radio-group.tsx'
]

const isSmall = (file: string, classes: string[]) =>
    SMALL_TEXT_FILES.includes(file) || classes.some(name => {
        const size = name.match(/^text-\[(\d+(?:\.\d+)?)px\]$/)
        return name === 'text-xs' || (!!size && Number(size[1]) <= SMALL_TEXT_PX)
    })

const colorClass = (
    classes: string[],
    property: 'bg' | 'text',
    variant: string
) =>
    classes
        .filter(name => name.startsWith(`${variant}${property}-`))
        .map(name => name.slice(variant.length + property.length + 1).split('/'))
        .filter(([utility]) => variableForUtility(utility))
        .map(([utility, alpha]) => ({
            token: variableForUtility(utility) as string,
            alpha: alpha ? Number(alpha) / 100 : 1
        }))
        .at(-1)

const requiredRatio = (
    text: string,
    small: boolean,
    theme: Theme
) => {
    const isOnFill = text.startsWith('on-') || text.endsWith('-foreground') || text.endsWith('-badge-text')
    if (theme === 'light' || isOnFill || NEUTRAL_TEXT.includes(text)) return TEXT_RATIO
    return small ? SMALL_COLORED_RATIO : COLORED_RATIO
}

const failingPairs = (theme: Theme) => classStrings.flatMap(({ file, classes }) => {
    const override = theme === 'dark' ? 'dark:' : undefined
    const pick = (property: 'bg' | 'text') =>
        (override && colorClass(classes, property, override)) || colorClass(classes, property, '')
    const [background, text] = [pick('bg'), pick('text')]
    if (!background || !text) return []
    const [fill, ink] = [background.token, text.token].map(name => rawValue(name, theme))
    if (!fill?.startsWith('#') || !ink?.startsWith('#')) return []

    const surface = blendOver(fill, themeHex('card', theme), background.alpha)
    const ratio = contrast(blendOver(ink, surface, text.alpha), surface)
    const required = ICON_ONLY_FILES.includes(file)
        ? ICON_RATIO
        : requiredRatio(text.token, isSmall(file, classes), theme)
    return ratio >= required
        ? []
        : [`${file}: ${text.token} on ${background.token} ${ratio.toFixed(2)}`]
})

const PALETTE = '(?:white|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3})'
const PALETTE_CLASS = new RegExp(`^((?:[^\\s]*:)?)(bg|text|border|from|to|via)-(${PALETTE})(?:/(\\d+))?$`)
// White overlays up to this strength only sit on gradients and coloured fills
const OVERLAY_MAX_ALPHA = 20

// The same in both themes on purpose: white on a gradient, the like button, the slider thumb
const SAME_IN_BOTH_THEMES = [
    'components/community/postDetail/PostDetailActions.tsx',
    'components/community/posts/postList/PostItem.tsx',
    'components/landing/',
    'components/shared/buttons/Button.tsx',
    'components/ui/slider.tsx'
]

const lacksDarkCounterpart = (name: string, classes: string[]) => {
    const match = name.match(PALETTE_CLASS)
    if (!match) return false
    const [, variant, property, color, alpha] = match
    if (variant.includes('dark:')) return false
    // White text and borders belong to coloured surfaces, checked by their own tests
    if (color === 'white' && (property !== 'bg' || Number(alpha ?? 100) <= OVERLAY_MAX_ALPHA)) return false
    return !classes.some(other => other.startsWith(`dark:${variant}${property}-`))
}

// Light failures that predate dark mode. Changing them changes the light design, so they wait for the owner
const KNOWN_LIGHT_FAILURES = [
    'constants/landing/landingFeatures.ts: secondary on secondary-light 2.26',
    'constants/mappings/profile.ts: secondary on secondary 2.31'
]

describe('class choices that follow the theme', () => {
    it.each(['mood', 'pain', 'energy'])('the %s slider icon reaches 3:1 on its circle in dark', metric => {
        expect(read('src/components/shared/inputs/SliderCard.tsx')).toContain('var(--card) 40%')
        const circle = blendOver(themeHex(`wellness-${metric}-fill`, 'dark'), themeHex('card', 'dark'), 0.6)

        expect(contrast(themeHex(`wellness-${metric}`, 'dark'), circle)).toBeGreaterThanOrEqual(ICON_RATIO)
    })

    it('every class pair in src meets the light rule', () => {
        expect(failingPairs('light')).toEqual(KNOWN_LIGHT_FAILURES)
    })

    it('every class pair in src meets the dark rule', () => {
        expect(failingPairs('dark')).toEqual([])
    })

    it('puts no white text on a solid token fill', () => {
        const offenders = classStrings
            .filter(({ classes }) =>
                classes.some(name => /^text-white(\/\d+)?$/.test(name))
                && !classes.some(name => name.startsWith('dark:bg-'))
                && classes.some(name => variableForUtility(name.match(/^bg-([\w-]+)$/)?.[1] ?? '')))
            .map(({ file }) => file)

        expect(offenders).toEqual([])
    })

    it('gives every white or palette fill a dark: counterpart', () => {
        const offenders = classStrings
            .filter(({ file }) => !SAME_IN_BOTH_THEMES.some(path => file.startsWith(path)))
            .flatMap(({ file, classes }) => classes
                .filter(name => lacksDarkCounterpart(name, classes))
                .map(name => `${file}: ${name}`))

        expect(offenders).toEqual([])
    })

    // The fill is set on a parent element, so the class pair check cannot see it
    it.each([
        'src/components/chat/messages/MessageBubble.tsx',
        'src/components/profile/goals/ActiveGoals.tsx',
        'src/components/profile/goals/ActiveGoalsSkeleton.tsx',
        'src/components/profile/EditBanner.tsx',
        'src/lib/goals/buildInfoConfig.ts'
    ])('%s uses on-fill, not white, over its coloured fill', file => {
        expect(read(file)).not.toMatch(/(text|bg)-white(?![\w-])(?! dark:bg-card)/)
    })

    it.each([
        'src/components/shared/cards/GradientCard.tsx',
        'src/components/shared/buttons/Button.tsx',
        'src/components/goals/form/GoalFormHeader.tsx'
    ])('%s keeps white text on its gradient in both themes', file => {
        const source = read(file)
        expect(source).toContain('text-white')
        expect(source).not.toContain('text-primary-foreground')
    })

    it.each(THEMES)('white reaches the gradient rule at both ends in %s', theme => {
        const startRatio = theme === 'light' ? 3.5 : TEXT_RATIO
        expect(contrast(WHITE, themeHex('primary-gradient-start', theme))).toBeGreaterThanOrEqual(startRatio)
        expect(contrast(WHITE, themeHex('primary-gradient-end', theme))).toBeGreaterThanOrEqual(TEXT_RATIO)
    })

    it.each(THEMES)('the dashed Add step tile is readable in %s', theme => {
        const source = read('src/components/shared/buttons/TileButton.tsx')
        const textToken = theme === 'dark' ? 'primary-deep' : 'primary'
        const textRatio = theme === 'dark' ? COLORED_RATIO : TEXT_RATIO
        const edge = blendOver(themeHex('primary', theme), themeHex('background', theme), 0.7)

        if (theme === 'dark') expect(source).toContain('dark:text-primary-deep')
        expect(themeContrast(textToken, 'background', theme)).toBeGreaterThanOrEqual(textRatio)
        expect(contrast(edge, themeHex('background', theme))).toBeGreaterThanOrEqual(ICON_RATIO)
    })

    it('uses bg-primary-foreground only behind primary text', () => {
        const offenders = classStrings
            .filter(({ classes }) => classes.includes('bg-primary-foreground') && !classes.includes('text-primary'))
            .map(({ file }) => file)

        expect(offenders).toEqual([])
    })

    it.each([
        '.dark .ql-snow .ql-stroke',
        '.dark .ql-snow .ql-fill',
        '.dark .ql-snow .ql-picker',
        '.dark .ql-editor.ql-blank::before',
        '.dark .ql-toolbar.ql-snow',
        '.dark .ql-container.ql-snow'
    ])('has a dark rule for %s', selector => {
        expect(read('src/styles/globals.css')).toContain(selector)
    })
})
