'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'

import { chatLocales } from '@/locales/chatLocales'

type ChatWelcomeProps = {
    name: string
}

export const ChatWelcome = ({
    name
}: ChatWelcomeProps) => {
    const t = useTranslations()

    return (
        <div className={'flex flex-1 flex-col items-center justify-center gap-3.5 px-2 py-6 text-center md:px-6 md:py-8 [@media(max-height:620px)]:gap-2 [@media(max-height:620px)]:py-2'}>
            <div className={'flex--center size-18 rounded-full bg-primary-light shadow-[0_4px_14px_rgba(0,93,167,0.12)] [@media(max-height:620px)]:hidden'}>
                <Image
                    src={'/assets/spark.webp'}
                    alt={''}
                    width={44}
                    height={44}
                />
            </div>
            <h3 className={'text-xl font-bold text-foreground'}>
                {t(chatLocales.welcome.title, { name })}
            </h3>
            <p className={'max-w-105 text-sm leading-relaxed text-muted-foreground [@media(max-height:740px)]:hidden'}>
                {t(chatLocales.welcome.text)}
            </p>
        </div>
    )
}
