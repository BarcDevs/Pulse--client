'use client'

import { usePathname } from 'next/navigation'

import { LayoutProps } from '@/types/react'

import { AccessibilityMenu } from '@/components/accessibility/AccessibilityMenu'
import { AppHeader } from '@/components/AppHeader'
import { DashboardClientProviders } from '@/components/layout/DashboardClientProviders'
import { MobileNavBar } from '@/components/layout/mobileNav/MobileNavBar'
import { Sidebar } from '@/components/layout/sidebar/Sidebar'
import { InstallPromptDialog } from '@/components/pwa/InstallPromptDialog'
import { Footer } from '@/components/shared/footer/Footer'

import { getAppShellMode } from '@/lib/appShell'
import { cn } from '@/lib/utils'

import { MAIN_CONTENT_ID } from '@/constants/accessibility'
import { ROUTES } from '@/constants/routes'

import { useAuth } from '@/context/AuthContext'

export const AppShell = ({
    children
}: LayoutProps) => {
    const pathname = usePathname()
    const { user } = useAuth()
    // A guest has no profile or dashboard, so the app shell is not for them
    const mode = getAppShellMode(pathname, !!user && !user.isGuest)
    const isChat = pathname === ROUTES.CHAT

    if (mode === 'none') {
        return children
    }

    if (mode === 'bare') {
        return (
            <div className={'flex min-h-screen flex-col'}>
                {/* These pages have no header of their own, except unsubscribe (auth layout) */}
                {pathname !== ROUTES.UNSUBSCRIBE && (
                    <header className={'flex justify-end bg-surface-page px-4 pt-2 print:hidden md:px-8'}>
                        <AccessibilityMenu/>
                    </header>
                )}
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
            {/* The chat is one fixed screen: its messages scroll inside, and there is no footer under it */}
            <div className={cn(
                'flex overflow-clip',
                isChat ? 'h-dvh' : 'min-h-screen'
            )}>
                <Sidebar className={'top-0 h-screen self-start print:hidden'}/>
                <div className={'flex min-w-0 flex-1 flex-col'}>
                    <AppHeader/>
                    <main
                        id={MAIN_CONTENT_ID}
                        tabIndex={-1}
                        className={cn(
                            'flex flex-1 flex-col bg-surface-page outline-none',
                            isChat ? 'min-h-0 overflow-hidden pb-20 md:pb-0' : 'overflow-x-clip'
                        )}
                    >
                        {children}
                    </main>
                    {!isChat && <Footer className={'pb-20 md:pb-0 print:hidden'}/>}
                </div>
            </div>
            <MobileNavBar/>
            <InstallPromptDialog/>
        </DashboardClientProviders>
    )
}
