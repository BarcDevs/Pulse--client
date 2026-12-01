'use client'

import Image from 'next/image'

import { UserAvatar } from '@/components/shared/avatars/UserAvatar'

import { getUserFallback } from '@/lib/utils'

import { useAuth } from '@/context/AuthContext'

type MessageAvatarProps = {
    role: 'user' | 'assistant'
}

export const MessageAvatar = ({
    role
}: MessageAvatarProps) => {
    const { user } = useAuth()

    if (role === 'assistant') {
        return (
            <div className={'flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-light'}>
                <Image
                    src={'/assets/spark.webp'}
                    alt={''}
                    width={24}
                    height={24}
                />
            </div>
        )
    }

    return (
        <UserAvatar
            initials={user
                ? getUserFallback(user.firstName, user.lastName)
                : ''}
            className={'shrink-0'}
        />
    )
}
