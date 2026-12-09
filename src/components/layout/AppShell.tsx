'use client'

import { usePathname } from 'next/navigation'

import { LayoutProps } from '@/types/react'

import { AppHeader } from '@/components/AppHeader'
import { DashboardClientProviders } from '@/components/layout/DashboardClientProviders'
import { MobileNavBar } from '@/components/layout/mobileNav/MobileNavBar'
import { Sidebar } from '@/components/layout/sidebar/Sidebar'
import { InstallPromptDialog } from '@/components/pwa/InstallPromptDialog'
import { Footer } from '@/components/shared/footer/Footer'

import { getAppShellMode } from '@/lib/appShell'

import { MAIN_CONTENT_ID } from '@/constants/accessibility'

import { useAuth } from '@/context/AuthContext'

export const AppShell = ({
    children
}: LayoutProps) => {
    const pathname = usePathname()
    const { user } = useAuth()
    // A guest has no profile or dashboard, so the app shell is not for them
    const mode = getAppShellMode(pathname, !!user && !user.isGuest)

    if (mode === 'none') {
        return children
    }

    if (mode === 'bare') {
        return (
            <div className={'flex min-h-screen flex-col'}>
                <main
                    id={MAIN_CONTENT_ID}
                    tabIndex={-1}
                    className={'flex flex-1 flex-col bg-surface-page outline-none'}
                >
                    {children}
                </main>
                <Footer className={'print:hidden'}/>
            </div>
        )
    }

    return (
        <DashboardClientProviders>
            <div className={'flex min-h-screen overflow-clip'}>
                <Sidebar className={'top-0 h-screen self-start print:hidden'}/>
                <div className={'flex min-w-0 flex-1 flex-col'}>
                    <AppHeader/>
                    <main
                        id={MAIN_CONTENT_ID}
                        tabIndex={-1}
                        className={'flex flex-1 flex-col overflow-x-clip bg-surface-page outline-none'}
                    >
                        {children}
                    </main>
                    <Footer className={'pb-20 lg:pb-0 print:hidden'}/>
                </div>
            </div>
            <MobileNavBar/>
            <InstallPromptDialog/>
        </DashboardClientProviders>
    )
}
