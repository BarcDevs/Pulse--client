'use client'

import { useCheckInStats } from '@/hooks/queries/useCheckInStats'
import { useLatestCheckIn } from '@/hooks/queries/useLatestCheckIn'

import { CheckInForm } from './forms/CheckInForm'
import { CheckInFormSkeletons } from './forms/CheckInFormSkeletons'
import { CheckInQuote } from './sections/Quote'

export const CheckInPageContent = () => {
    const {
        latestCheckIn,
        isLoading,
        isFetchedAfterMount
    } = useLatestCheckIn()
    const { data: stats } = useCheckInStats('weekly')

    // A retry after a failed load must not unmount the form and drop typed input
    const checkInForm = isLoading && !isFetchedAfterMount
        ? <CheckInFormSkeletons/>
        : (
            <CheckInForm
                latestCheckIn={latestCheckIn}
                stats={stats ?? null}
            />
        )

    return (
        <div className={'space-y-6 p-6'}>
            <CheckInQuote/>
            {checkInForm}
        </div>
    )
}
