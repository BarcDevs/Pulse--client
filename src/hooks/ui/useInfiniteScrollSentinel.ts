import {
    useEffect,
    useRef
} from 'react'

type UseInfiniteScrollSentinelParams = {
    hasNextPage: boolean
    isFetchingNextPage: boolean
    fetchNextPage: () => unknown
}

export const useInfiniteScrollSentinel = ({
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage
}: UseInfiniteScrollSentinelParams) => {
    const sentinelRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer =
            new IntersectionObserver(
                (entries) => {
                    if (
                        entries[0].isIntersecting
                        && hasNextPage
                        && !isFetchingNextPage
                    ) {
                        void fetchNextPage()
                    }
                },
                { threshold: 0.1 }
            )

        if (sentinelRef.current) {
            observer.observe(
                sentinelRef.current
            )
        }

        return () =>
            observer.disconnect()
    }, [hasNextPage, isFetchingNextPage, fetchNextPage])

    return sentinelRef
}
