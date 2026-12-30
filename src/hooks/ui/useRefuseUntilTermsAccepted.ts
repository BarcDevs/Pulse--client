'use client'

import { authState } from '@/lib/auth'

import { useAuth } from '@/context/AuthContext'

// For actions that leave the screen before the server answers: the server would
// refuse and what was typed would be gone, so stop here with the same notice
export const useRefuseUntilTermsAccepted = () => {
    const { user } = useAuth()

    return () => {
        if (!user?.needsTermsAcceptance) return false

        authState.onTermsRequired?.()
        return true
    }
}
