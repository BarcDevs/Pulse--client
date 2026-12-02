import { useTranslations } from 'next-intl'

import { Card } from '@/components/shared/cards/Card'
import { CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

import {
    CHAT_PANEL_MILESTONE_DAYS,
    CHAT_PANEL_MILESTONE_DAYS_LEFT,
    CHAT_PANEL_MILESTONE_PERCENT
} from '@/constants/chat'

import { chatLocales } from '@/locales/chatLocales'

export const NextMilestoneCard = () => {
    const t = useTranslations()

    return (
        <Card
            variant={'primary'}
            className={'bg-linear-to-br from-primary-gradient-start to-blue-900'}
        >
            <CardContent className={'pt-6'}>
                <p className={'label-uppercase opacity-60'}>
                    {t(chatLocales.sidebar.nextMilestoneLabel)}
                </p>
                <div className={'my-2 flex items-center justify-between gap-2'}>
                    <h3 className={'text-lg font-bold'}>
                        {t(
                            chatLocales.sidebar.nextMilestoneTitle,
                            { days: CHAT_PANEL_MILESTONE_DAYS }
                        )}
                    </h3>
                    <span className={'rounded-full bg-secondary-fixed/15 px-2.5 py-0.5 text-xs font-semibold text-secondary-fixed'}>
                        {t(
                            chatLocales.sidebar.nextMilestoneBadge,
                            { days: CHAT_PANEL_MILESTONE_DAYS_LEFT }
                        )}
                    </span>
                </div>
                <Progress
                    value={CHAT_PANEL_MILESTONE_PERCENT}
                    className={'h-1.5 bg-white/15 [&>div]:bg-secondary-fixed'}
                />
            </CardContent>
        </Card>
    )
}
