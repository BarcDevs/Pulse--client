import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { ChevronDown } from 'lucide-react'

import type { ContextProps } from '@/types/react'

import { TextButton } from '@/components/shared/buttons/TextButton'
import { FoldablePanel } from '@/components/shared/content/FoldablePanel'

import { cn } from '@/lib/utils'

import { checkInLocales } from '@/locales/checkInLocales'

// The optional fields, always folded until asked for, also when already saved
export const CheckInMoreDetails = ({
    children
}: ContextProps) => {
    const t = useTranslations()
    const [open, setOpen] = useState(false)

    return (
        <div>
            <TextButton
                type={'button'}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className={'mx-auto flex min-h-11 items-center gap-1.5'}
            >
                {t(checkInLocales.moreDetails)}
                <ChevronDown className={cn('size-4 transition-transform duration-200', open && 'rotate-180')}/>
            </TextButton>
            <FoldablePanel
                open={open}
                onFound={() => setOpen(true)}
                className={'space-y-4 pt-2'}
            >
                {children}
            </FoldablePanel>
        </div>
    )
}
