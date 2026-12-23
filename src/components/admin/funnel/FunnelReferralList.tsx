'use client'

import { useTranslations } from 'next-intl'

import type { FunnelReferral } from '@/types/referralFunnel'

import { adminLocales } from '@/locales/adminLocales'

const t0 = adminLocales.funnel

type FunnelReferralListProps = {
    referrals: FunnelReferral[]
}

export const FunnelReferralList = ({
    referrals
}: FunnelReferralListProps) => {
    const t = useTranslations()

    return (
        <details>
            <summary className={'cursor-pointer text-sm font-semibold'}>
                {t(t0.referrals.title)} ({referrals.length})
            </summary>
            <table className={'mt-3 w-full text-xs'}>
                <thead className={'text-muted-foreground'}>
                    <tr>
                        <th className={'text-start font-normal'}>#</th>
                        <th className={'text-start font-normal'}>
                            {t(t0.referrals.entered)}
                        </th>
                        <th className={'text-start font-normal'}>
                            {t(t0.referrals.reached)}
                        </th>
                        <th className={'text-end font-normal'}>
                            {t(t0.referrals.checkIns)}
                        </th>
                        <th className={'text-end font-normal'}>
                            {t(t0.referrals.signup)}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {referrals.map((referral) => (
                        <tr key={referral.id} className={'border-t border-border'}>
                            <td className={'py-1 font-mono'} dir={'ltr'}>
                                {referral.id}
                            </td>
                            <td className={'py-1'}>
                                {referral.createdAt.slice(0, 10)}
                            </td>
                            <td className={'py-1'}>
                                {t(t0.steps[referral.furthestStep])}
                            </td>
                            <td className={'py-1 text-end'}>
                                {referral.checkIns}
                            </td>
                            <td className={'py-1 text-end'}>
                                {referral.signupMethod
                                    ? t(t0.referrals[referral.signupMethod])
                                    : '-'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </details>
    )
}
