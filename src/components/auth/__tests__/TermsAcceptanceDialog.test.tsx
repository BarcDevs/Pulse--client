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

const mockLogout = vi.fn()
const mockSetUser = vi.fn()
let mockUser: Record<string, unknown> | null = null
let mockPathname = '/dashboard'

vi.mock('next-intl', () => ({
    useTranslations: () => Object.assign(
        (key: string) => key,
        { raw: (key: string) => key }
    )
}))

vi.mock('next/navigation', () => ({
    usePathname: () => mockPathname
}))

vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({
        user: mockUser,
        setUser: mockSetUser
    })
}))

vi.mock('@/hooks/mutations/useLogout', () => ({
    useLogout: () => ({
        actions: { logout: mockLogout }
    })
}))

const mockInvalidate = vi.fn()
const mockQueryClient = { invalidateQueries: mockInvalidate }

vi.mock('@tanstack/react-query', () => ({
    useQueryClient: () => mockQueryClient
}))

vi.mock('@/components/settings/sections/DeactivateSection', () => ({
    DeactivateSection: () => <div data-testid={'delete-account'}/>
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

describe('TermsAcceptanceDialog', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockPathname = '/dashboard'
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

    it('stays closed on the legal pages so they can be read', () => {
        mockPathname = '/privacy'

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

        render(<TermsAcceptanceDialog/>)

        expect(screen.getByText(`auth.termsGate.${key}`)).toBeTruthy()
    })

    it('blocks the accept button until the terms box is ticked', () => {
        render(<TermsAcceptanceDialog/>)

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

        render(<TermsAcceptanceDialog/>)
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

        render(<TermsAcceptanceDialog/>)
        fireEvent.click(screen.getByTestId('terms-gate-terms'))
        fireEvent.click(screen.getByTestId('terms-gate-accept'))

        await waitFor(() => expect(acceptTerms).toHaveBeenCalledWith(
            expect.objectContaining({ acceptReminderEmails: false })
        ))
    })

    it('shows an error and keeps the dialog when saving fails', async () => {
        vi.mocked(acceptTerms).mockRejectedValueOnce(new Error('fail'))

        render(<TermsAcceptanceDialog/>)
        fireEvent.click(screen.getByTestId('terms-gate-terms'))
        fireEvent.click(screen.getByTestId('terms-gate-accept'))

        expect(await screen.findByRole('alert')).toBeTruthy()
        expect(mockSetUser).not.toHaveBeenCalled()
    })

    it('logs out when the user declines', () => {
        render(<TermsAcceptanceDialog/>)

        fireEvent.click(screen.getByText('auth.termsGate.logout'))

        expect(mockLogout).toHaveBeenCalled()
    })

    it('cannot be escaped with Escape', () => {
        render(<TermsAcceptanceDialog/>)

        fireEvent.keyDown(document.activeElement ?? document.body, {
            key: 'Escape'
        })

        expect(screen.getByTestId('terms-gate-accept')).toBeTruthy()
    })

    it('still lets the user delete the account', () => {
        render(<TermsAcceptanceDialog/>)

        expect(screen.getByTestId('delete-account')).toBeTruthy()
    })

    it('opens from the link on a legal page', () => {
        mockPathname = '/privacy'
        render(<TermsAcceptanceDialog/>)

        fireEvent.click(screen.getByText('auth.termsGate.open'))

        expect(screen.getByTestId('terms-gate-accept')).toBeTruthy()
    })

    it('tells a tab that thought it had accepted, with a way to the popup', () => {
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

    it('adds no notice while the popup is already open', () => {
        render(<TermsAcceptanceDialog/>)

        act(() => authState.onTermsRequired?.())

        expect(toast.error).not.toHaveBeenCalled()
    })
})
