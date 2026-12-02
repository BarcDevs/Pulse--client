'use client'

import { ContextProps } from '@/types/react'

import { CheckInProvider } from '@/context/CheckInContext'
import { MobileNavProvider } from '@/context/MobileNavContext'

export const DashboardClientProviders = ({
    children
}: ContextProps) => (
    <CheckInProvider>
        <MobileNavProvider>
            {children}
        </MobileNavProvider>
    </CheckInProvider>
)
