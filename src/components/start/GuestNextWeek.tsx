import { useTranslations } from 'next-intl'

import { Card } from '@/components/shared/cards/Card'

import { startLocales } from '@/locales/startLocales'

// What an account adds, so the save button has a reason behind it
export const GuestNextWeek = () => {
    const t = useTranslations()
    const { nextWeek } = startLocales.result

    return (
        <Card
            className={'gap-3 p-5'}
            data-testid={'guest-next-week'}
        >
            <h2 className={'text-base font-semibold text-foreground'}>
                {t(nextWeek.title)}
            </h2>
            <ul className={'flex list-disc flex-col gap-1.5 ps-5 text-sm text-foreground'}>
                {[nextWeek.trends, nextWeek.goals, nextWeek.support].map((line) => (
                    <li key={line}>{t(line)}</li>
                ))}
            </ul>
            <p className={'rounded-xl border border-dashed border-border px-3 py-2 text-sm text-muted-foreground'}>
                <span className={'me-2 rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-foreground'}>
                    {t(startLocales.sample.label)}
                </span>
                {t(startLocales.sample.insight)}
            </p>
        </Card>
    )
}
