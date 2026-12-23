'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import {
    Lock,
    Shield,
    UserX
} from 'lucide-react'

import { Button } from '@/components/shared/buttons/Button'
import { GuidelineItem } from '@/components/shared/content/GuidelineItem'

import { ROUTES } from '@/constants/routes'

import { appSettings } from '@/config/appSettings'

import { communityLocales } from '@/locales/communityLocales'

export const GuidelinesCard = () => {
    const t = useTranslations()

    return (
        <div className={'rounded-2xl border border-primary/20 bg-primary/5 p-5'}>
            <h3 className={'mb-2 font-semibold text-foreground'}>
                {t('community.guidelines.title')}
            </h3>
            <p className={'mb-4 text-sm text-muted-foreground'}>
                {t('community.guidelines.description', {
                    brandName: appSettings.brandName
                })}
            </p>
            <div className={'space-y-2'}>
                <GuidelineItem
                    icon={Shield}
                    label={t(communityLocales.guidelines.rules.kind)}
                />
                <GuidelineItem
                    icon={Lock}
                    label={t(communityLocales.guidelines.rules.noAdvice)}
                />
                <GuidelineItem
                    icon={UserX}
                    label={t(communityLocales.guidelines.rules.privacy)}
                />
            </div>
            <Button
                asChild
                variant={'secondary'}
                size={'sm'}
                className={'mt-4 w-full'}
            >
                <Link href={`${ROUTES.TERMS}#community`}>
                    {t('community.guidelines.readGuidelines')}
                </Link>
            </Button>
        </div>
    )
}