'use client'

import Image from 'next/image'

import { UserAvatar } from '@/components/shared/avatars/UserAvatar'
import { MessageAvatar as MessageAvatarSlot } from '@/components/ui/message'

import { getUserFallback } from '@/lib/utils'

import { useAuth } from '@/context/AuthContext'

type MessageAvatarProps = {
    role: 'user' | 'assistant'
}

export const MessageAvatar = ({
    role
}: MessageAvatarProps) => {
    const { user } = useAuth()

    return (
        // Level with the line under the bubble, as in the design
        <MessageAvatarSlot className={'bg-transparent group-has-data-[slot=message-footer]/message:translate-y-0'}>
            {role === 'assistant'
                ? (
                    <div className={'flex size-9 items-center justify-center rounded-full bg-primary-light'}>
                        <Image
                            src={'/assets/spark.webp'}
                            alt={''}
                            width={24}
                            height={24}
                        />
                    </div>
                )
                : (
                    <UserAvatar
                        initials={user
                            ? getUserFallback(user.firstName, user.lastName)
                            : ''}
                    />
                )}
        </MessageAvatarSlot>
    )
}
