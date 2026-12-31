import { readSource, toRgb } from './contrast'

export type Theme = 'light' | 'dark'

const globalsCss = readSource('src/styles/globals.css')

const parseVariables = (selector: string): Map<string, string> => {
    const start = globalsCss.indexOf(`\n${selector} {`)
    const block = globalsCss.slice(start, globalsCss.indexOf('\n}', start))
    return new Map(
        [...block.matchAll(/^\s*--([\w-]+):\s*([^;]+);/gm)]
            .map(match => [match[1], match[2].trim()])
    )
}

export const rootVariables = parseVariables(':root')
export const darkVariables = parseVariables('.dark')

const themeColorNames = new Map(
    [...globalsCss.matchAll(/--color-([\w-]+):\s*var\(--([\w-]+)\);/g)]
        .map(match => [match[1], match[2]])
)

export const variableForUtility = (utility: string) => themeColorNames.get(utility)

export const isColorValue = (value: string) =>
    /^(#|rgb|var\(|linear-gradient|repeating-linear-gradient)/.test(value)

export const rawValue = (name: string, theme: Theme): string | undefined => {
    const value = (theme === 'dark' && darkVariables.get(name)) || rootVariables.get(name)
    const reference = value?.match(/^var\(--([\w-]+)\)$/)
    return reference ? rawValue(reference[1], theme) : value
}

const toHex = (channels: number[]) =>
    '#' + channels.map(channel => Math.round(channel).toString(16).padStart(2, '0')).join('')

export const blendOver = (
    foreground: string,
    background: string,
    alpha: number
): string => {
    const under = toRgb(background)
    return toHex(toRgb(foreground).map((channel, index) => channel * alpha + under[index] * (1 - alpha)))
}

export const themeHex = (name: string, theme: Theme): string => {
    const value = rawValue(name, theme)
    if (
        !value
        || !/^#[0-9a-fA-F]{6}$/.test(value)
    )
        throw new Error(`Token --${name} has no hex value in ${theme}: ${value}`)
    return value
}
