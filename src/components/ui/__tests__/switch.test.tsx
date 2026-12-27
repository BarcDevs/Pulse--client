import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Switch } from '@/components/ui/switch'

describe('Switch', () => {
    it('stays LTR inside an RTL page, with no RTL thumb offset', () => {
        render(
            <div dir={'rtl'}>
                <Switch defaultChecked/>
            </div>
        )
        const root = screen.getByRole('switch')

        expect(root.getAttribute('dir')).toBe('ltr')
        expect((root.firstChild as HTMLElement).className).not.toContain('rtl:')
    })
})
