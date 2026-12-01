import { useTranslations } from 'next-intl'

import { Badge } from '@/components/shared/badges/Badge'
import { Card } from '@/components/shared/cards/Card'
import { CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

import {
    CHAT_PANEL_MILESTONE_DAYS,
    CHAT_PANEL_MILESTONE_PERCENT
} from '@/constants/chat'

import { chatLocales } from '@/locales/chatLocales'

export const NextMilestoneCard = () => {
    const t = useTranslations()

    return (
        <Card variant={'primary'}>
            <CardContent className={'pt-6'}>
                <p className={'label-uppercase opacity-80'}>
                    {t(chatLocales.sidebar.nextMilestoneLabel)}
                </p>
                <h3 className={'mt-1 text-lg font-semibold'}>
                    {t(
                        chatLocales.sidebar.nextMilestoneTitle,
                        { days: CHAT_PANEL_MILESTONE_DAYS }
                    )}
                </h3>
                <Badge
                    variant={'onGradient'}
                    className={'mt-2'}
                >
                    {t(
                        chatLocales.sidebar.nextMilestoneBadge,
                        { percent: CHAT_PANEL_MILESTONE_PERCENT }
                    )}
                </Badge>
                <Progress
                    value={CHAT_PANEL_MILESTONE_PERCENT}
                    className={'mt-4 h-2 bg-white/20'}
                />
            </CardContent>
        </Card>
    )
}
