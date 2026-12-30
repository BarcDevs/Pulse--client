import { useTranslations } from 'next-intl'

import type { StartFunnelCounts } from '@/types/referralFunnel'

import { Card } from '@/components/shared/cards/Card'

import { adminLocales } from '@/locales/adminLocales'

const STEPS = ['formShown', 'sliderMoved', 'submitted', 'submitFailed'] as const

type StartPageFunnelCardProps = {
    counts: StartFunnelCounts
}

export const StartPageFunnelCard = ({
    counts
}: StartPageFunnelCardProps) => {
    const t = useTranslations()
    const { startPage } = adminLocales.funnel

    return (
        <Card
            className={'gap-3 p-5'}
            data-testid={'start-page-funnel'}
        >
            <h2 className={'text-lg font-semibold text-foreground'}>
                {t(startPage.title)}
            </h2>
            <dl className={'flex flex-col gap-1.5 text-sm'}>
                {STEPS.map((step) => (
                    <div
                        key={step}
                        className={'flex justify-between gap-4'}
                    >
                        <dt className={'text-muted-foreground'}>
                            {t(startPage[step])}
                        </dt>
                        <dd className={'font-semibold text-foreground tabular-nums'}>
                            {counts[step]}
                        </dd>
                    </div>
                ))}
            </dl>
            <p className={'text-xs text-muted-foreground'}>
                {t(startPage.note)}
            </p>
        </Card>
    )
}
