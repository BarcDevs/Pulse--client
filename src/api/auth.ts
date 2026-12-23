import type { AuthResponse } from '@/types/auth'
import type { LegalVersionsType } from '@/types/legal'
import type { Response } from '@/types/responses'
import type { Role } from '@/types/user'

import {
    getCsrfToken,
    setCsrfToken
} from '@/lib/csrf'
import { captureReferral } from '@/lib/referralCapture'

import { api } from '@/api/index'
import { ENDPOINTS } from '@/api/routes'
import type { ChangeEmailSchema } from '@/validations/forms/changeEmailSchema'
import type { LoginSchema } from '@/validations/forms/loginSchema'
import type { SignupSchema } from '@/validations/forms/signupSchema'
import type { UpgradeGuestSchema } from '@/validations/forms/upgradeGuestSchema'

type ConfirmedEmailUser = {
    id: string
    firstName: string
    lastName: string
    username: string
    email: string
    role: Role
}

export const login = async (
    credentials: LoginSchema
): Promise<AuthResponse> => {
    const res = await api.post<Response<AuthResponse>>(
        ENDPOINTS.auth.login,
        credentials
    )
    return res.data.data
}

export type SignupPayload = Omit<SignupSchema, 'confirmPassword'>
    & LegalVersionsType

export const signup = async (
    userData: SignupPayload
): Promise<AuthResponse> => {
    const res = await api.post<Response<AuthResponse>>(
        ENDPOINTS.auth.signup,
        userData
    )
    return res.data.data
}

// The server rejects guest sign-in without this header (it blocks plain
// cross-site form posts)
const postGuest = () => api.post<Response<AuthResponse>>(
    ENDPOINTS.auth.guest,
    undefined,
    { headers: { 'X-Requested-With': 'XMLHttpRequest' } }
)

// Idempotent: a valid guest cookie gets the same guest back
export const createGuest = async ():
    Promise<AuthResponse> => {
    // The guest is created on landing; the referral cookie must exist before it
    await captureReferral()
    const res = await postGuest()
    return res.data.data
}

// Converts the guest row in place, so its check-ins are kept. The CSRF token
// lives in memory only and /auth/me does not return one, so after a reload
// ask the idempotent guest endpoint for a fresh one first. A 201 there means
// the guest cookie was gone and a new, empty guest was made, so stop instead
// of upgrading the wrong account
export type UpgradeGuestPayload = UpgradeGuestSchema & {
    acceptTerms: true
} & LegalVersionsType

export const upgradeGuest = async (
    credentials: UpgradeGuestPayload
): Promise<AuthResponse> => {
    if (!getCsrfToken()) {
        const guest = await postGuest()
        if (guest.status === 201)
            throw new Error('Guest session lost')
    }
    const res = await api.post<Response<AuthResponse>>(
        ENDPOINTS.auth.upgradeGuest,
        credentials
    )
    return res.data.data
}

export type AcceptTermsPayload = LegalVersionsType & {
    acceptTerms: true
    acceptReminderEmails?: boolean
}

// For a signed-in user the server flags with needsTermsAcceptance. The CSRF
// token lives in memory only, so after a reload fetch a fresh one first
export const acceptTerms = async (
    payload: AcceptTermsPayload
): Promise<AuthResponse> => {
    if (!getCsrfToken())
        setCsrfToken((await refresh())._csrf)
    const res = await api.post<Response<AuthResponse>>(
        ENDPOINTS.auth.acceptTerms,
        payload
    )
    return res.data.data
}

// Public: the token from the reminder email is the proof
export const unsubscribeReminders = async (
    token: string
): Promise<void> => {
    await api.post(ENDPOINTS.auth.unsubscribeReminders, { token })
}

export const getMe = async ():
    Promise<AuthResponse> => {
    const res = await api.get<Response<AuthResponse>>(ENDPOINTS.auth.me)
    return res.data.data
}

// Logout is a CSRF-protected POST. The token lives in memory only, so after
// a reload fetch a fresh one first
export const logout = async ():
    Promise<null> => {
    if (!getCsrfToken())
        setCsrfToken((await refresh())._csrf)
    await api.post(ENDPOINTS.auth.logout)
    return null
}

export const refresh = async ():
    Promise<{ _csrf: string }> => {
    const res = await api.get<Response<{
        _csrf: string
    }>>(ENDPOINTS.auth.refresh)
    return res.data.data
}

// Always succeeds, whether or not the email has an account
export const requestPasswordReset = async (
    email: string
): Promise<void> => {
    await api.post(ENDPOINTS.auth.forgotPassword, { email })
}

// Does not consume the code; 400 AUTH_RESET_PASSWORD on a wrong/expired code or unknown email
export const verifyResetCode = async (input: {
    email: string
    userOTP: number
}): Promise<void> => {
    await api.post(ENDPOINTS.auth.verifyResetCode, input)
}

export const resetPassword = async (input: {
    email: string
    newPassword: string
    userOTP: number
}): Promise<void> => {
    await api.put(ENDPOINTS.auth.resetPassword, input)
}

export const changeEmail = async (
    input: ChangeEmailSchema
): Promise<void> => {
    await api.post(ENDPOINTS.auth.changeEmail, input)
}

export const confirmEmailChange = async (
    input: { OTP: number }
): Promise<{ user: ConfirmedEmailUser }> => {
    const res = await api.post<Response<{
        user: ConfirmedEmailUser
    }>>(ENDPOINTS.auth.confirmEmailChange, input)
    return res.data.data
}
