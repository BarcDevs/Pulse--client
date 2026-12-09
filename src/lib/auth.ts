import {
    AxiosError,
    AxiosInstance,
    InternalAxiosRequestConfig
} from 'axios'

import type { LegalVersionsType } from '@/types/legal'

import {
    clearCsrfToken
} from '@/lib/csrf'

import { getSafeRedirectUrl } from '@/utils/redirect'

import config from '@/config'

export type QueuedRequest = {
    resolve: (value: any) => void
    reject: (error: any) => void
    config: InternalAxiosRequestConfig
}

export const authState = {
    isRefreshing: false,
    isShuttingDown: false,
    isCommunityPage: false,
    requestQueue: [] as QueuedRequest[],
    onRefreshSuccess: null as (() => void) | null,
    onNetworkRecovery: null as (() => void) | null
}

export const callRefresh = async ():
    Promise<boolean> => {
    try {
        const { refresh } = await import('@/api/auth')
        await refresh()
        authState.onRefreshSuccess?.()
        return true
    } catch {
        return false
    }
}

export const performRefresh = async (
    skipLogout = false
): Promise<boolean> => {
    const success = await callRefresh()
    if (!success && !skipLogout) await initiateLogout()
    return success
}

const rejectAll = (error: AxiosError) => {
    authState.requestQueue.forEach((req) => {
        req.reject(error)
    })
    authState.requestQueue = []
}

export const flushQueue = (
    api: AxiosInstance,
    success: boolean,
    error?: AxiosError
) => {
    authState.requestQueue.forEach((req) => {
        if (authState.isShuttingDown) {
            req.reject(
                error
                || new AxiosError('App shutting down')
            )
        } else if (success) {
            req.resolve(api(req.config))
        } else {
            req.reject(
                error
                || new AxiosError('Refresh failed')
            )
        }
    })
    authState.requestQueue = []
}

export const initiateLogout = async (
    redirectPath?: string
) => {
    authState.isRefreshing = false

    try {
        const { logout } = await import('@/api/auth')
        await logout()
    } catch {/** Ignore errors during logout */}

    // Cleared after the call, which needs the token
    clearCsrfToken()

    authState.isShuttingDown = true
    rejectAll(new AxiosError('Session expired'))

    if (typeof window !== 'undefined') {
        const path = redirectPath
            ?? window.location.pathname + window.location.search
        window.location.href =
            `/login?redirect=${encodeURIComponent(path)}`
    }
}

export const redirectToGoogleAuth = async (
    redirect?: string | null,
    legalVersions?: LegalVersionsType,
    acceptReminderEmails = false
) => {
    const url = new URL(
        `/api/${config.serverApiVersion}/auth/google`,
        window.location.origin
    )
    const safeRedirect = getSafeRedirectUrl(redirect, '')
    if (safeRedirect) url.searchParams.set('redirect', safeRedirect)
    if (legalVersions) {
        url.searchParams.set('terms', legalVersions.termsVersion)
        url.searchParams.set('privacy', legalVersions.privacyVersion)
        if (acceptReminderEmails)
            url.searchParams.set('reminders', 'true')
    }
    window.location.href = url.toString()
}