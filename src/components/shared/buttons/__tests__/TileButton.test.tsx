import {
    describe,
    expect,
    it
} from 'vitest'

import { render, screen } from '@testing-library/react'

import { TileButton } from '@/components/shared/buttons/TileButton'

describe(
    'TileButton looks',
    () => {
        it(
            'dashed look draws a dashed, transparent, flat tile',
            () => {
                render(<TileButton look={'dashed'}>{'tile'}</TileButton>)

                const { className } = screen.getByRole('button')
                expect(className).toContain('border-dashed')
                expect(className).toContain('bg-transparent')
                expect(className).toContain('shadow-none')
            }
        )

        it(
            'outlined look uses the card background',
            () => {
                render(<TileButton look={'outlined'}>{'tile'}</TileButton>)

                expect(screen.getByRole('button').className).toContain('bg-card')
            }
        )

        it(
            'filled look is the default',
            () => {
                render(<TileButton>{'tile'}</TileButton>)

                expect(screen.getByRole('button').className).toContain('bg-surface-section')
            }
        )
    }
)
