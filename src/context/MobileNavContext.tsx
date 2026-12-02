'use client'

import {
    createContext,
    useContext,
    useState
} from 'react'

import { ContextProps } from '@/types/react'

type MobileNavContextType = {
    isDrawerOpen: boolean
    setDrawerOpen: (open: boolean) => void
}

const MobileNavContext = createContext<MobileNavContextType | null>(null)

// Shared by the bottom nav's "More" button and the header's menu button
export const MobileNavProvider = ({
    children
}: ContextProps) => {
    const [isDrawerOpen, setDrawerOpen] = useState(false)

    const value: MobileNavContextType = {
        isDrawerOpen,
        setDrawerOpen
    }

    return (
        <MobileNavContext.Provider value={value}>
            {children}
        </MobileNavContext.Provider>
    )
}

export const useMobileNav = () => {
    const context = useContext(MobileNavContext)

    if (!context)
        throw new Error('useMobileNav must be used within a MobileNavProvider')

    return context
}
