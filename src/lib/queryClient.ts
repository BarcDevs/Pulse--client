import {
    defaultShouldDehydrateQuery,
    QueryClient
} from '@tanstack/react-query'

import { isTermsRequiredError } from '@/lib/errors'

import { minuteInMs } from '@/constants/time'

const originalError = console.error

console.error = (...args: any[]) => {
    const error = args[0]
    if (error?.silent === true) return
    originalError(...args)
}

if (typeof window !== 'undefined') {
    window.addEventListener('unhandledrejection', (event) => {
        if (event.reason?.silent === true) {
            event.preventDefault()
        }
    })
}

const createQueryClient = () =>
    new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 5 * minuteInMs,
                gcTime: 10 * minuteInMs,
                // Asking again cannot pass before the user accepts the terms
                retry: (failureCount: number, error: Error) =>
                    !isTermsRequiredError(error) && failureCount <= 2,
                refetchOnWindowFocus: false,
                refetchOnReconnect: true
            },
            // A write whose answer was lost may have been saved, so only the
            // user decides to send it again
            mutations: {
                retry: false
            },
            dehydrate: {
                shouldDehydrateQuery: (query: any) =>
                    defaultShouldDehydrateQuery(query)
                    || query.state.status === 'pending'
            }
        }
    })

// Any finite gcTime arms a timer when a query is created. On the server that
// timer keeps the whole request and its rendered page in memory for minutes,
// so a burst of visits fills the heap. Infinity arms no timer, and the client
// is freed with its request. Applied here so a hook's own gcTime can't undo it
const createServerQueryClient = () => {
    const client = createQueryClient()
    const applyDefaults = client.defaultQueryOptions.bind(client)

    client.defaultQueryOptions = ((
        options: Parameters<typeof applyDefaults>[0]
    ) => applyDefaults({
        ...options,
        gcTime: Infinity
    })) as QueryClient['defaultQueryOptions']

    return client
}

let clientSingleton: QueryClient | undefined

export const getQueryClient = () => {
    if (typeof window === 'undefined')
        return createServerQueryClient()

    if (!clientSingleton)
        clientSingleton = createQueryClient()

    return clientSingleton
}