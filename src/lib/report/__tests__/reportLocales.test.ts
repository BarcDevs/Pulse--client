import { reportLocales } from '@/locales/reportLocales'

import enMessages from '../../../../messages/en-US.json'
import heMessages from '../../../../messages/he-IL.json'

const collectKeys = (node: unknown): string[] =>
    typeof node === 'string'
        ? [node]
        : Object.values(node as object).flatMap(collectKeys)

const resolveMessage = (
    messages: Record<string, unknown>,
    key: string
) =>
    key
        .split('.')
        .reduce<unknown>(
            (node, part) =>
                (node as Record<string, unknown>)?.[part],
            messages
        )

describe('reportLocales', () => {
    it.each([
        ['en-US', enMessages],
        ['he-IL', heMessages]
    ])('has every key in %s', (_name, messages) => {
        const missing = collectKeys(reportLocales).filter(
            (key) => typeof resolveMessage(messages, key) !== 'string'
        )

        expect(missing).toEqual([])
    })
})
