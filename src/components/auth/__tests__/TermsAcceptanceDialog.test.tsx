import type { ReactNode } from 'react'
import { toast } from 'sonner'
import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    fireEvent,
    render,
    screen,
    waitFor
} from '@testing-library/react'

import { TermsAcceptanceDialog } from '@/components/auth/TermsAcceptanceDialog'

import { authState } from '@/lib/auth'

import { LEGAL_VERSIONS } from '@/constants/legal'

import { acceptTerms } from '@/api/auth'

const mockSetUser = vi.fn()
let mockUser: Record<string, unknown> | null = null

vi.mock('next-intl', () => ({
    useTranslations: () => Object.assign(
        (key: string) => key,
        { raw: (key: string) => key }
    )
}))

vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({
        user: mockUser,
        setUser: mockSetUser
    })
}))

const mockInvalidate = vi.fn()
const mockQueryClient = { invalidateQueries: mockInvalidate }

vi.mock('@tanstack/react-query', () => ({
    useQueryClient: () => mockQueryClient
}))

vi.mock('@/lib/auth', () => ({
    authState: { onTermsRequired: null }
}))

vi.mock('sonner', () => ({
    toast: { error: vi.fn(), dismiss: vi.fn() }
}))

vi.mock('@/api/auth', () => ({
    acceptTerms: vi.fn()
}))

const renderOpen = () => {
    render(<TermsAcceptanceDialog/>)
    act(() => authState.onTermsRequired?.())
    const [, options] = vi.mocked(toast.error).mock.calls.at(-1)!
    render(<>{options?.description as ReactNode}</>)
    fireEvent.click(screen.getByText('auth.termsGate.open'))
}

describe('TermsAcceptanceDialog', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockUser = {
            id: 'u1',
            isGuest: false,
            needsTermsAcceptance: true
        }
    })

    it('stays closed for an account that already accepted', () => {
        mockUser = { id: 'u1', needsTermsAcceptance: false }

        render(<TermsAcceptanceDialog/>)

        expect(screen.queryByTestId('terms-gate-accept')).toBeNull()
    })

    it('stays closed for a guest', () => {
        mockUser = {
            id: 'u1',
            isGuest: true,
            needsTermsAcceptance: true
        }

        render(<TermsAcceptanceDialog/>)

        expect(screen.queryByTestId('terms-gate-accept')).toBeNull()
    })

    it('stays closed until asked for, so the app can be browsed', () => {
        render(<TermsAcceptanceDialog/>)

        expect(screen.queryByTestId('terms-gate-accept')).toBeNull()
    })

    it.each([
        ['2026-09-01T00:00:00Z', 'updatedDescription'],
        ['2026-12-12T00:00:00Z', 'newAccountDescription']
    ])('explains why, for an account created at %s', (createdAt, key) => {
        mockUser = {
            id: 'u1',
            needsTermsAcceptance: true,
            createdAt
        }

        renderOpen()

        expect(screen.getByText(`auth.termsGate.${key}`)).toBeTruthy()
    })

    it('blocks the accept button until the terms box is ticked', () => {
        renderOpen()

        const accept = screen.getByTestId('terms-gate-accept')
        expect(accept.hasAttribute('disabled')).toBe(true)

        fireEvent.click(screen.getByTestId('terms-gate-terms'))
        expect(accept.hasAttribute('disabled')).toBe(false)
    })

    it('sends both versions and updates the user when accepted', async () => {
        const updated = { id: 'u1', needsTermsAcceptance: false }
        vi.mocked(acceptTerms).mockResolvedValueOnce({
            user: updated,
            _csrf: 'x'
        } as never)

        renderOpen()
        fireEvent.click(screen.getByTestId('terms-gate-terms'))
        fireEvent.click(screen.getByTestId('terms-gate-reminders'))
        fireEvent.click(screen.getByTestId('terms-gate-accept'))

        await waitFor(() => expect(mockSetUser).toHaveBeenCalledWith(updated))
        expect(mockInvalidate).toHaveBeenCalled()
        expect(acceptTerms).toHaveBeenCalledWith({
            acceptTerms: true,
            acceptReminderEmails: true,
            ...LEGAL_VERSIONS
        })
    })

    it('sends no reminder opt-in when that box is left empty', async () => {
        vi.mocked(acceptTerms).mockResolvedValueOnce({
            user: {},
            _csrf: 'x'
        } as never)

        renderOpen()
        fireEvent.click(screen.getByTestId('terms-gate-terms'))
        fireEvent.click(screen.getByTestId('terms-gate-accept'))

        await waitFor(() => expect(acceptTerms).toHaveBeenCalledWith(
            expect.objectContaining({ acceptReminderEmails: false })
        ))
    })

    it('shows an error and keeps the dialog when saving fails', async () => {
        vi.mocked(acceptTerms).mockRejectedValueOnce(new Error('fail'))

        renderOpen()
        fireEvent.click(screen.getByTestId('terms-gate-terms'))
        fireEvent.click(screen.getByTestId('terms-gate-accept'))

        expect(await screen.findByRole('alert')).toBeTruthy()
        expect(mockSetUser).not.toHaveBeenCalled()
    })

    it.each([
        ['the close button', () =>
            fireEvent.click(screen.getByText('auth.termsGate.close'))],
        ['Escape', () =>
            fireEvent.keyDown(document.activeElement ?? document.body, {
                key: 'Escape'
            })]
    ])('can be closed with %s', (_, close) => {
        renderOpen()

        close()

        expect(screen.queryByTestId('terms-gate-accept')).toBeNull()
    })

    it('refreshes a tab that thought it had accepted', () => {
        mockUser = { id: 'u1', needsTermsAcceptance: false }
        render(<TermsAcceptanceDialog/>)

        act(() => authState.onTermsRequired?.())

        expect(mockInvalidate).toHaveBeenCalledWith({
            queryKey: ['auth', 'me']
        })
        expect(toast.error).toHaveBeenCalledWith(
            'auth.termsGate.required',
            expect.objectContaining({ id: 'terms-required' })
        )
    })
})
