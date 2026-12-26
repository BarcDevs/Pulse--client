import {
    describe,
    expect,
    it
} from 'vitest'

import { render, screen } from '@testing-library/react'

import { Button } from '@/components/shared/buttons/Button'

import { contrast, token } from '@/__tests__/helpers/contrast'

const WCAG_AA_TEXT = 4.5
const WHITE = '#ffffff'
const TEXT_COLOR_CLASS = /\btext-(primary-gradient-(?:start|end))\b/

describe('Button onGradient contrast', () => {
    it('uses a text color that passes WCAG AA on its white background', () => {
        render(<Button variant={'onGradient'}>{'Sign in'}</Button>)

        const textClass = TEXT_COLOR_CLASS.exec(screen.getByRole('button').className)?.[1]

        expect(textClass).toBeDefined()
        expect(contrast(token(textClass!), WHITE)).toBeGreaterThanOrEqual(WCAG_AA_TEXT)
    })
})
