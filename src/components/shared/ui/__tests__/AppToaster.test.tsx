import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render } from '@testing-library/react'

import { AppToaster } from '../AppToaster'

const sonnerProps = vi.hoisted(() => vi.fn())

vi.mock('sonner', () => ({
    Toaster: (props: unknown) => {
        sonnerProps(props)
        return null
    }
}))

describe('AppToaster', () => {
    it('stays light whatever the OS prefers', () => {
        render(<AppToaster/>)

        expect(sonnerProps).toHaveBeenLastCalledWith(
            expect.objectContaining({ theme: 'light' })
        )
    })
})
