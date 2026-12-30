'use client'

import { useCheckInStats } from '@/hooks/queries/useCheckInStats'
import { useLatestCheckIn } from '@/hooks/queries/useLatestCheckIn'

import { CheckInForm } from './CheckInForm'
import { CheckInFormSkeletons } from './CheckInFormSkeletons'

// The check-in form, filled with what was already saved today
export const TodayCheckInForm = () => {
    const {
        latestCheckIn,
        isLoading,
        isFetchedAfterMount
    } = useLatestCheckIn()
    const { data: stats } = useCheckInStats('weekly')

    // A retry after a failed load must not unmount the form and drop typed input
    return isLoading && !isFetchedAfterMount
        ? <CheckInFormSkeletons/>
        : (
            <CheckInForm
                latestCheckIn={latestCheckIn}
                stats={stats ?? null}
            />
        )
}
