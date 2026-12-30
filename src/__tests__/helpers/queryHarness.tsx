import type { ReactNode } from 'react'
import { vi } from 'vitest'

import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query'
import { renderHook } from '@testing-library/react'

export const createQueryHarness = () => {
    const client = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false }
        }
    })
    const invalidate = vi.spyOn(client, 'invalidateQueries')
    const wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={client}>
            {children}
        </QueryClientProvider>
    )

    return { client, invalidate, wrapper }
}

export const renderQueryHook = <T,>(hook: () => T) => {
    const harness = createQueryHarness()
    const rendered = renderHook(hook, { wrapper: harness.wrapper })

    return { ...harness, ...rendered }
}

export const invalidatedKeys = (
    invalidate: ReturnType<typeof createQueryHarness>['invalidate']
) => invalidate.mock.calls.map(([filters]) => filters?.queryKey)
