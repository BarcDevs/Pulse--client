'use client'

import { ClassName } from '@/types/react'

import { Logo } from '@/components/shared/brand/Logo'
import { StickySidebar } from '@/components/shared/StickySidebar'

import { cn } from '@/lib/utils'

import { NavSection } from './sections/NavSection'

type SidebarProps = {
    className?: ClassName
}

export const Sidebar = ({
    className
}: SidebarProps) => (
    <StickySidebar className={cn(
        // Tablet (md): 64px icons only. Desktop (lg): full width with labels. Phone: hidden, the bottom nav takes over
        'w-16 lg:w-64 border-r border-border bg-surface-card flex flex-col max-md:hidden',
        className
    )}>
        <div className={'flex justify-center p-3 lg:justify-start lg:p-4'}>
            <Logo labelClassName={'max-lg:hidden'}/>
        </div>
        <div className={'flex-1 space-y-6 py-4 flex flex-col'}>
            <div className={'flex-1'}>
                <NavSection/>
            </div>
        </div>
    </StickySidebar>
)
