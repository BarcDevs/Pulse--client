import Image from 'next/image'

import { ClassName } from '@/types/react'

import { cn } from '@/lib/utils'

type IconProps = {
    name: string
    size: number
    alt?: string
    className?: ClassName
}

export const Icon = ({
    name,
    size,
    alt = 'icon',
    className
}: IconProps) => (
    <Image
        src={`/assets/icons/${name}.svg`}
        alt={alt}
        width={size}
        height={size}
        loading={'eager'}
        className={cn('object-contain', className)}
    />
)
