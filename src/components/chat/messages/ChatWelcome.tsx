'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'

import { ChatEmpty } from '@/components/shared/chat/ChatEmpty'

import { chatLocales } from '@/locales/chatLocales'

type ChatWelcomeProps = {
    name: string
}

export const ChatWelcome = ({
    name
}: ChatWelcomeProps) => {
    const t = useTranslations()

    return (
        <ChatEmpty
            media={
                <div className={'flex--center size-18 rounded-full bg-primary-light shadow-[0_4px_14px_rgba(0,93,167,0.12)]'}>
                    <Image
                        src={'/assets/spark.webp'}
                        alt={''}
                        width={44}
                        height={44}
                    />
                </div>
            }
            title={
                <h3>
                    {t(chatLocales.welcome.title, { name })}
                </h3>
            }
            text={t(chatLocales.welcome.text)}
        />
    )
}
