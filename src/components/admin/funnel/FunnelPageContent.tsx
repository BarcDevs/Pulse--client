'use client'

import { useTranslations } from 'next-intl'

import { EmptyState } from '@/components/shared/EmptyState'
import { ErrorDisplay } from '@/components/shared/ErrorDisplay'
import { PageHeader } from '@/components/shared/PageHeader'
import { Skeleton } from '@/components/ui/skeleton'

import { useReferralFunnel } from '@/hooks/queries/useReferralFunnel'
import { useStartFunnel } from '@/hooks/queries/useStartFunnel'

import { useAuth } from '@/context/AuthContext'

import { adminLocales } from '@/locales/adminLocales'

import { FunnelSourceCard } from './FunnelSourceCard'
import { StartPageFunnelCard } from './StartPageFunnelCard'

const t0 = adminLocales.funnel

export const FunnelPageContent = () => {
    const t = useTranslations()
    const { user, isLoading: isAuthLoading } = useAuth()
    const isAdmin = user?.role === 'ADMIN'
    const {
        data,
        isLoading,
        isError,
        error
    } = useReferralFunnel(isAdmin)
    const { data: startCounts } = useStartFunnel(isAdmin)

    return (
        <div className={'mx-auto max-w-5xl px-4 py-10'}>
            <PageHeader
                title={t(t0.title)}
                subtitle={t(t0.subtitle)}
            />
            {isAuthLoading && <Skeleton className={'h-64 w-full'}/>}
            {!isAuthLoading && !isAdmin && (
                <EmptyState message={t(t0.adminOnly)}/>
            )}
            {isAdmin && isLoading && <Skeleton className={'h-64 w-full'}/>}
            {isAdmin && isError && <ErrorDisplay error={error}/>}
            {isAdmin && startCounts && (
                <div className={'mb-6'}>
                    <StartPageFunnelCard counts={startCounts}/>
                </div>
            )}
            {isAdmin && data && data.length === 0 && (
                <EmptyState message={t(t0.empty)}/>
            )}
            {isAdmin && data && data.length > 0 && (
                <div className={'space-y-6'}>
                    <p className={'text-sm text-muted-foreground'}>
                        {t(t0.testNote)} {t(t0.saveNote)}
                    </p>
                    {data.map((source) => (
                        <FunnelSourceCard
                            key={source.source}
                            source={source}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
