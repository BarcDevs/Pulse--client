import { readFileSync } from 'fs'
import path from 'path'
import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render } from '@testing-library/react'

import { Logo } from '@/components/shared/brand/Logo'
import { GuestHeader } from '@/components/start/GuestHeader'

import { HEADER_LOGO_DARK_SRC, HEADER_LOGO_SRC } from '@/constants/brandAssets'

vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: null })
}))

vi.mock('next/image', () => ({
    default: ({
        src,
        className
    }: {
        src: string
        className?: string
    }) => (
        <img
            src={src}
            alt={''}
            className={className}
        />
    )
}))

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

// The header logo shows at 40px; 2x covers retina screens
const MAX_HEADER_LOGO_PX = 80
const VP8_FRAME_DIMENSIONS_OFFSET = 26
const VP8X_CANVAS_OFFSET = 24
const FOURTEEN_BIT_MASK = 0x3fff

const readWebpSize = (filePath: string) => {
    const file = readFileSync(filePath)
    const chunk = file.toString('ascii', 12, 16)

    if (chunk === 'VP8X')
        return {
            width: file.readUIntLE(VP8X_CANVAS_OFFSET, 3) + 1,
            height: file.readUIntLE(VP8X_CANVAS_OFFSET + 3, 3) + 1
        }

    if (chunk === 'VP8 ')
        return {
            width: file.readUInt16LE(VP8_FRAME_DIMENSIONS_OFFSET) & FOURTEEN_BIT_MASK,
            height: file.readUInt16LE(VP8_FRAME_DIMENSIONS_OFFSET + 2) & FOURTEEN_BIT_MASK
        }

    throw new Error(`Unexpected WebP chunk ${chunk}`)
}

const imageSrc = (container: HTMLElement) =>
    container.querySelector('img')?.getAttribute('src')

describe('header logo', () => {
    it('is no larger than twice its displayed size', () => {
        const { width, height } = readWebpSize(
            path.join(process.cwd(), 'public', HEADER_LOGO_SRC)
        )

        expect(width).toBeLessThanOrEqual(MAX_HEADER_LOGO_PX)
        expect(height).toBeLessThanOrEqual(MAX_HEADER_LOGO_PX)
    })

    it('is the image the app header loads', () => {
        const { container } = render(<Logo />)

        expect(imageSrc(container)).toBe(HEADER_LOGO_SRC)
    })

    it('is the image the guest header loads', () => {
        const { container } = render(<GuestHeader />)

        expect(imageSrc(container)).toBe(HEADER_LOGO_SRC)
    })

    it('has a dark copy no larger than twice its displayed size', () => {
        const { width, height } = readWebpSize(
            path.join(process.cwd(), 'public', HEADER_LOGO_DARK_SRC)
        )

        expect(width).toBeLessThanOrEqual(MAX_HEADER_LOGO_PX)
        expect(height).toBeLessThanOrEqual(MAX_HEADER_LOGO_PX)
    })

    it.each([
        ['app', Logo],
        ['guest', GuestHeader]
    ])('swaps to the dark copy with dark: classes in the %s header', (_header, Header) => {
        const { container } = render(<Header />)
        const [light, dark] = container.querySelectorAll('img')

        expect(light.getAttribute('class')).toContain('dark:hidden')
        expect(dark.getAttribute('src')).toBe(HEADER_LOGO_DARK_SRC)
        expect(dark.getAttribute('class')).toContain('hidden')
        expect(dark.getAttribute('class')).toContain('dark:block')
    })
})
