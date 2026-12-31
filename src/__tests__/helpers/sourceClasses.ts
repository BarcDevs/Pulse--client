import { readdirSync } from 'fs'
import path from 'path'

import { readSource } from './contrast'

const SOURCE_ROOT = path.resolve(__dirname, '../..')

export type ClassString = {
    file: string
    classes: string[]
}

const listSources = (): string[] =>
    readdirSync(SOURCE_ROOT, {
        recursive: true,
        encoding: 'utf8'
    })
        .map(file => file.replaceAll('\\', '/'))
        .filter(file => /\.tsx?$/.test(file) && !file.includes('__tests__'))

export const classStrings: ClassString[] = listSources().flatMap(file =>
    [...readSource(`src/${file}`).matchAll(/'([^'\n]*)'|`([^`]*)`|"([^"\n]*)"/g)]
        .map(match => ({
            file,
            classes: (match[1] ?? match[2] ?? match[3]).split(/\s+/).filter(Boolean)
        }))
)
