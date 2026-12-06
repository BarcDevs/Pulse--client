'use client'

import { useLatestCheckIn } from '@/hooks/queries/useLatestCheckIn'
import { useRecordReferralEvent } from '@/hooks/useRecordReferralEvent'

import { FEATURES } from '@/config/features'

import { DashboardAIInsight } from './cards/AiInsight'
import { DashboardCheckInCard } from './cards/CheckInCard'
import { DashboardDailyObservation } from './cards/DailyObservation'
import { DashboardStatsCards } from './stats/StatsCards'
import { DashboardChartSidebar } from './DashboardChartSidebar'

export const DashboardPageContent = () => {
    const { isTodayCheckInExists } = useLatestCheckIn()
    useRecordReferralEvent('dashboard')

    return (
        <div className={'p-6 space-y-6'}>
            <div className={'grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch'}>
                <div className={'lg:col-span-2'}>
                    {!isTodayCheckInExists && (
                        <DashboardCheckInCard/>
                    )}
                    {
                        FEATURES.motivationFeedback
                        && isTodayCheckInExists
                        && (
                            <DashboardAIInsight className={'pt-6 px-4 pb-4 lg:px-10 lg:pb-6 h-full'}/>
                        )}
                </div>
                <DashboardDailyObservation/>
            </div>

            <DashboardStatsCards/>
            <DashboardChartSidebar
                showInsightPrompt={!isTodayCheckInExists}
            />
        </div>
    )
}
