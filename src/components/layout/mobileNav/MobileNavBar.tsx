'use client'

import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'

import { MoreHorizontal } from 'lucide-react'

import { NavItemButton } from '@/components/shared/buttons/NavItemButton'

import {
    filterNavItemsByFeatures,
    isRouteActive
} from '@/lib/navigation'

import { MOBILE_NAV_ITEMS } from '@/constants/mobileNavItems'

import { useMobileNav } from '@/context/MobileNavContext'

import { globalLocales } from '@/locales/globalLocales'

import { MobileNavDrawer } from './MobileNavDrawer'
import { MobileNavItem } from './MobileNavItem'

export const MobileNavBar = () => {
    const pathname = usePathname()
    const t = useTranslations()
    const {
        isDrawerOpen,
        setDrawerOpen
    } = useMobileNav()

    const filteredItems = filterNavItemsByFeatures(MOBILE_NAV_ITEMS)

    return (
        <>
            <nav className={'fixed inset-x-0 bottom-0 border-t border-border bg-surface-card md:hidden z-40'}>
                <div className={'flex items-start justify-between h-20 px-1 pt-3.5'}>
                    {filteredItems.map((item) => (
                        <MobileNavItem
                            key={item.id}
                            item={item}
                            isActive={isRouteActive(pathname, item.href)}
                        />
                    ))}
                    <NavItemButton
                        layout={'stacked'}
                        onClick={() => setDrawerOpen(true)}
                    >
                        <MoreHorizontal className={'size-5 shrink-0'}/>
                        <span className={'w-full text-[10px] font-medium text-center leading-tight'}>
                            {t(globalLocales.nav.sidebar.more)}
                        </span>
                    </NavItemButton>
                </div>
            </nav>
            <MobileNavDrawer
                open={isDrawerOpen}
                onOpenChangeAction={setDrawerOpen}
            />
        </>
    )
}
