import Image from 'next/image'
import { useTranslations } from 'next-intl'

import { AccessibilityMenu } from '@/components/accessibility/AccessibilityMenu'
import { Badge } from '@/components/shared/badges/Badge'

import { HEADER_LOGO_DARK_SRC, HEADER_LOGO_SRC } from '@/constants/brandAssets'

import { appSettings } from '@/config/appSettings'

import { startLocales } from '@/locales/startLocales'

export const GuestHeader = () => {
    const t = useTranslations()

    return (
        <header className={'flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-5 md:h-16 md:px-12'}>
            <div className={'flex items-center gap-2'}>
                <Image
                    src={HEADER_LOGO_SRC}
                    alt={''}
                    width={30}
                    height={30}
                    className={'size-7.5 object-contain dark:hidden'}
                />
                <Image
                    src={HEADER_LOGO_DARK_SRC}
                    alt={''}
                    width={30}
                    height={30}
                    className={'hidden size-7.5 object-contain dark:block'}
                />
                <span className={'font-(family-name:--font-heading) text-lg font-extrabold tracking-tight text-logo'}>
                    {appSettings.brandName}
                </span>
                <Badge variant={'neutral'}>
                    {t(startLocales.guest.badge)}
                </Badge>
            </div>
            <AccessibilityMenu/>
        </header>
    )
}
