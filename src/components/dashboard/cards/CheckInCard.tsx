'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { ArrowRight, ClipboardCheck } from 'lucide-react'

import { Badge } from '@/components/shared/badges/Badge'
import { Button } from '@/components/shared/buttons/Button'
import { GradientCard } from '@/components/shared/cards/GradientCard'

import { ROUTES } from '@/constants/routes'

import { dashboardLocales } from '@/locales/dashboardLocales'

export const DashboardCheckInCard = () => {
    const t = useTranslations()

    return (
        <GradientCard
            className={'relative overflow-hidden'}
            data-testid={'check-in-prompt'}
        >
            <div className={'relative z-10'}>
                <Badge
                    variant={'onGradient'}
                    className={'mb-4'}
                >
                    {t(dashboardLocales.checkIn.badge)}
                </Badge>
                <h2 className={'mb-2 text-2xl font-semibold'}>
                    {t(dashboardLocales.checkIn.title)}
                </h2>
                <p className={'mb-6 max-w-md text-white/90'}>
                    {t(dashboardLocales.checkIn.description)}
                </p>
                <Button
                    asChild
                    variant={'onGradient'}
                >
                    <Link href={ROUTES.CHECK_IN}>
                        {t(dashboardLocales.checkIn.button)}
                        <ArrowRight className={'ms-2 size-4 rtl:-scale-x-100'}/>
                    </Link>
                </Button>
            </div>

            <div className={'absolute -end-4 -bottom-4 opacity-20'}>
                <ClipboardCheck className={'size-48'}/>
            </div>
        </GradientCard>
    )
}
