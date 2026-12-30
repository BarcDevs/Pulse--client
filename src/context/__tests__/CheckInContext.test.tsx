import { toast } from 'sonner'
import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query'
import {
    fireEvent,
    render,
    screen,
    waitFor
} from '@testing-library/react'

import {
    CheckInProvider,
    useCheckIn
} from '@/context/CheckInContext'

import { handleCheckInSubmit } from '@/handlers/actions/checkIn'

import type { CheckInSchema } from '@/validations/forms/checkInSchema'

vi.mock('next/navigation', () => ({
    useRouter: () => ({ push: vi.fn() })
}))
vi.mock('next-intl', () => ({
    useLocale: () => 'en-US',
    useTranslations: () => (key: string) => key
}))
vi.mock('sonner', () => ({
    toast: Object.assign(vi.fn(), { error: vi.fn(), success: vi.fn() })
}))
vi.mock('@/handlers/actions/checkIn', () => ({
    handleCheckInSubmit: vi.fn()
}))
vi.mock('@/lib/checkIn/optimisticCheckIn', () => ({
    applyOptimisticCheckIn: () => () => vi.fn()
}))
vi.mock('@/hooks/queries/useProfile', () => ({
    useProfile: () => ({ profile: undefined })
}))
vi.mock('@/hooks/useCheckInInsightsPolling', () => ({
    useCheckInInsightsPolling: vi.fn()
}))
vi.mock('@/hooks/ui/useRefuseUntilTermsAccepted', () => ({
    useRefuseUntilTermsAccepted: () => () => false
}))
vi.mock('@/components/checkIn/InsightDialog', () => ({
    InsightDialog: () => null
}))

const Probe = () => {
    const { submitCheckIn, hasSavedCheckIn } = useCheckIn()

    return (
        <button onClick={() => submitCheckIn({} as CheckInSchema)}>
            {String(hasSavedCheckIn)}
        </button>
    )
}

const submit = () => {
    render(
        <QueryClientProvider client={new QueryClient()}>
            <CheckInProvider>
                <Probe/>
            </CheckInProvider>
        </QueryClientProvider>
    )
    fireEvent.click(screen.getByRole('button'))
}

describe('CheckInProvider hasSavedCheckIn', () => {
    beforeEach(() => {
        vi.mocked(handleCheckInSubmit).mockReset()
    })

    it('is set once the server saves the check-in', async () => {
        vi.mocked(handleCheckInSubmit).mockResolvedValue({ id: 'check-in-1' } as never)
        submit()

        await waitFor(() => expect(screen.getByRole('button')).toHaveTextContent('true'))
        expect(toast.success).toHaveBeenCalledWith('checkIn.savedMessage')
    })

    it('stays unset when saving fails', async () => {
        vi.mocked(handleCheckInSubmit).mockRejectedValue(new Error('offline'))
        submit()

        await waitFor(() => expect(handleCheckInSubmit).toHaveBeenCalled())
        expect(screen.getByRole('button')).toHaveTextContent('false')
    })
})
