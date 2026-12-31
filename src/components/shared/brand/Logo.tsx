'use client'

import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@/lib/utils'

import { HEADER_LOGO_DARK_SRC, HEADER_LOGO_SRC } from '@/constants/brandAssets'
import { ROUTES } from '@/constants/routes'

import { appSettings } from '@/config/appSettings'

import { useAuth } from '@/context/AuthContext'

const BRAND_NAME = appSettings.brandName

type LogoProps = {
    labelClassName?: string
}

export const Logo = ({
    labelClassName
}: LogoProps) => {
    const { user } = useAuth()

    return (
        <Link
            href={user ? ROUTES.DASHBOARD : ROUTES.HOME}
            className={'flex items-center gap-2'}
        >
            <div className={'flex size-10 items-center justify-center rounded-xl'}>
                <Image
                    src={HEADER_LOGO_SRC}
                    alt={''}
                    width={40}
                    height={40}
                    className={'w-10 h-10 rounded-lg object-contain dark:hidden'}
                />
                <Image
                    src={HEADER_LOGO_DARK_SRC}
                    alt={''}
                    width={40}
                    height={40}
                    className={'hidden w-10 h-10 rounded-lg object-contain dark:block'}
                />
            </div>

            <span className={cn(
                'font-(family-name:--font-heading) text-xl font-semibold text-logo',
                labelClassName
            )}>
                {BRAND_NAME}
            </span>
        </Link>
    )
}
