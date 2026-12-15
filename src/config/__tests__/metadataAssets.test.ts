// @vitest-environment node
import { readdirSync } from 'fs'
import path from 'path'
import {
    describe,
    expect,
    it
} from 'vitest'

import { LOGO_PATH } from '@/constants/structuredData'

import { getAppMetadata } from '@/config/appMetadata'

const PUBLIC_DIR = path.resolve(__dirname, '../../../public')

// readdir, not existsSync: the production server is Linux, where a path that
// differs only in letter case is a 404, while macOS and Windows would match it
const existsWithExactCase = (publicPath: string) => {
    const { dir, base } = path.parse(publicPath)

    return readdirSync(path.join(PUBLIC_DIR, dir)).includes(base)
}

const metadata = getAppMetadata()
const openGraphImages = [metadata.openGraph?.images ?? []].flat()
    .map((image) => (typeof image === 'object' && 'url' in image ? String(image.url) : String(image)))

describe('metadata asset paths', () => {
    it.each(openGraphImages)('serves the OG image %s', (url) => {
        expect(existsWithExactCase(url)).toBe(true)
    })

    it('serves the JSON-LD logo', () => {
        expect(existsWithExactCase(LOGO_PATH)).toBe(true)
    })
})
