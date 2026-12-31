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
    act,
    fireEvent,
    render,
    screen,
    waitFor
} from '@testing-library/react'

import type {
    CheckIn,
    CheckInStats
} from '@/types/checkIn'

import { CheckInPageContent } from '@/components/checkIn/CheckInPageContent'

import { toDateStrInTimezone } from '@/lib/time'

import { checkInQueryKeys } from '@/constants/queryKeys'

import {
    fetchCheckIns,
    fetchCheckInStats
} from '@/api/checkIn'
import { checkInLocales } from '@/locales/checkInLocales'

vi.mock(
    'next-intl',
    () => ({
        useTranslations: () => Object.assign(
            (key: string) => key,
            { raw: () => ({}) }
        )
    })
)

vi.mock(
    '@/api/checkIn',
    () => ({
        fetchCheckIns: vi.fn(),
        fetchCheckInStats: vi.fn()
    })
)

vi.mock(
    '@/context/AuthContext',
    () => ({
        useAuth: () => ({ setNetworkError: vi.fn() })
    })
)

const checkInState = vi.hoisted(() => ({ isSubmitted: false }))

vi.mock(
    '@/context/CheckInContext',
    () => ({
        useCheckIn: () => ({
            submitCheckIn: vi.fn(),
            isSubmitted: checkInState.isSubmitted
        })
    })
)

vi.mock(
    '@/hooks/queries/useProfile',
    () => ({
        useProfile: () => ({ profile: { timezone: 'UTC' } })
    })
)

vi.mock(
    '@/components/checkIn/sections/Quote',
    () => ({
        CheckInQuote: () => <blockquote>quote</blockquote>
    })
)

const todayCheckIn: CheckIn = {
    id: 'check-in-1',
    userId: 'user-1',
    checkInDate: toDateStrInTimezone(new Date(), 'UTC'),
    moodScore: 5,
    painLevel: 3,
    activities: [],
    notes: 'felt calm',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
}

const skeletonTestId = 'check-in-form-skeletons'

const queryNotes = () =>
    screen.queryByPlaceholderText(checkInLocales.journal.placeholder)

const renderPage = (client: QueryClient) =>
    render(
        <QueryClientProvider client={client}>
            <CheckInPageContent/>
        </QueryClientProvider>
    )

describe('CheckInPageContent', () => {
    let resolveCheckIns: (checkIns: CheckIn[]) => void
    let client: QueryClient

    beforeEach(() => {
        checkInState.isSubmitted = false
        client = new QueryClient({
            defaultOptions: { queries: { retry: false } }
        })
        vi.mocked(fetchCheckIns).mockReturnValue(
            new Promise<CheckIn[]>(resolve => {
                resolveCheckIns = resolve
            })
        )
        vi.mocked(fetchCheckInStats).mockReturnValue(
            new Promise<CheckInStats>(() => {})
        )
    })

    it('shows a skeleton and no form until the latest check-in loads', () => {
        renderPage(client)

        expect(screen.getByTestId(skeletonTestId)).toBeInTheDocument()
        expect(queryNotes()).not.toBeInTheDocument()
    })

    it('prefills the form with the fetched check-in', async () => {
        renderPage(client)
        resolveCheckIns([todayCheckIn])

        await waitFor(() => expect(queryNotes()).toHaveValue('felt calm'))
        expect(screen.queryByTestId(skeletonTestId)).not.toBeInTheDocument()
    })

    it('mounts the form at once when the check-in is cached', async () => {
        const first = renderPage(client)
        resolveCheckIns([todayCheckIn])
        await waitFor(() => expect(queryNotes()).toHaveValue('felt calm'))
        first.unmount()

        renderPage(client)

        expect(queryNotes()).toHaveValue('felt calm')
        expect(screen.queryByTestId(skeletonTestId)).not.toBeInTheDocument()
    })

    it('keeps typed notes when a failed load is retried', async () => {
        vi.mocked(fetchCheckIns).mockRejectedValueOnce(new Error('offline'))
        renderPage(client)
        await waitFor(() => expect(queryNotes()).toBeInTheDocument())
        fireEvent.change(queryNotes()!, { target: { value: 'typed' } })

        await act(async () => {
            void client.refetchQueries({ queryKey: checkInQueryKeys.all })
            // Query notifies its observers on a timer
            await new Promise(resolve => setTimeout(resolve, 0))
        })

        expect(screen.queryByTestId(skeletonTestId)).not.toBeInTheDocument()
        expect(queryNotes()).toHaveValue('typed')
    })

    // The quote pushed the first slider under the fold on phones
    it('shows no quote above the form', () => {
        renderPage(client)

        expect(screen.queryByText('quote')).not.toBeInTheDocument()
    })

    // On a phone the app header already carries the title
    it('shows the page title and hides it on mobile', () => {
        renderPage(client)

        const heading = screen.getByRole('heading', { name: checkInLocales.pageTitle })

        expect(heading.parentElement).toHaveClass('hidden', 'md:block')
        expect(screen.getByText(checkInLocales.pageSubtitle)).toBeInTheDocument()
    })

    it('replaces the form with feedback while a save is in flight', () => {
        checkInState.isSubmitted = true

        renderPage(client)

        expect(screen.getByText(checkInLocales.submittedFeedback)).toBeInTheDocument()
        expect(queryNotes()).not.toBeInTheDocument()
        expect(screen.queryByTestId(skeletonTestId)).not.toBeInTheDocument()
    })
})
