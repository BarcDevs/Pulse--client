'use client'

import { useTranslations } from 'next-intl'

import type { FunnelSource, FunnelStep } from '@/types/referralFunnel'

import { Card } from '@/components/shared/cards/Card'
import { CardContent } from '@/components/ui/card'

import { adminLocales } from '@/locales/adminLocales'

import { FunnelReferralList } from './FunnelReferralList'

const t0 = adminLocales.funnel

const stepRows: { step: FunnelStep, field: keyof FunnelSource }[] = [
    { step: 'visited', field: 'visits' },
    { step: 'guest', field: 'guests' },
    { step: 'checkedIn', field: 'checkedIn' },
    { step: 'saveDialog', field: 'saveDialog' },
    { step: 'signedUp', field: 'signedUp' },
    { step: 'dashboard', field: 'dashboard' }
]

const extraFields = [
    'noCheckIn',
    'returnedD1',
    'returnedD7',
    'signedUpGoogle',
    'signedUpEmail',
    'emailVerified'
] as const

const percentOf = (value: number, base: number) =>
    base > 0 ? `${Math.round((value / base) * 100)}%` : '-'

type FunnelSourceCardProps = {
    source: FunnelSource
}

export const FunnelSourceCard = ({
    source
}: FunnelSourceCardProps) => {
    const t = useTranslations()

    return (
        <Card>
            <CardContent className={'pt-6 space-y-6'}>
                <h2 className={'text-xl font-bold text-foreground'}>
                    {source.source}
                </h2>
                <table className={'w-full text-sm'}>
                    <tbody>
                        {stepRows.map(({ step, field }, index) => {
                            const value = source[field] as number
                            const previous = index > 0
                                ? source[stepRows[index - 1].field] as number
                                : 0

                            return (
                                <tr key={step} className={'border-b border-border'}>
                                    <td className={'py-2 text-start'}>
                                        {t(t0.steps[step])}
                                    </td>
                                    <td className={'py-2 text-end font-semibold'}>
                                        {value}
                                    </td>
                                    <td className={'py-2 text-end text-muted-foreground w-16'}>
                                        {index > 0 && percentOf(value, previous)}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                <dl className={'grid grid-cols-2 gap-x-6 gap-y-2 text-sm'}>
                    {extraFields.map((field) => (
                        <div key={field} className={'flex justify-between gap-2'}>
                            <dt className={'text-muted-foreground'}>
                                {t(t0.extras[field])}
                            </dt>
                            <dd className={'font-semibold'}>
                                {source[field]}
                            </dd>
                        </div>
                    ))}
                    <div className={'flex justify-between gap-2'}>
                        <dt className={'text-muted-foreground'}>
                            {t(t0.extras.medianHoursToSignup)}
                        </dt>
                        <dd className={'font-semibold'}>
                            {source.medianHoursToSignup === null
                                ? '-'
                                : t(t0.extras.hours, {
                                    count: source.medianHoursToSignup
                                })}
                        </dd>
                    </div>
                </dl>
                <FunnelReferralList referrals={source.referrals}/>
            </CardContent>
        </Card>
    )
}
