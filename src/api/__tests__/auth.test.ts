import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

vi.mock(
    '@/api/index',
    () => ( {
        api: {
            post: vi.fn(),
            get: vi.fn()
        }
    } ))

import {
    clearCsrfToken,
    getCsrfToken,
    setCsrfToken
} from '@/lib/csrf'

import { api } from '@/api'
import {
    acceptTerms,
    getMe,
    login,
    logout,
    refresh,
    signup,
    unsubscribeReminders
} from '@/api/auth'
import { ENDPOINTS } from '@/api/routes'

// ==================== auth API ====================
describe(
    'auth API',
    () => {
        beforeEach(() => {
            vi.clearAllMocks()
        })

        // ==================== login ====================
        describe(
            'login',
            () => {
                it(
                    'should POST to /auth/login with credentials',
                    async () => {
                        const credentials = {
                            email: 'user@example.com',
                            password: 'Test@1234',
                            remember: false
                        }
                        vi.mocked(api.post)
                            .mockResolvedValueOnce({
                                data: {
                                    message: 'ok',
                                    data: {
                                        token: 't',
                                        _csrf: 'csrf'
                                    }
                                }
                            })

                        await login(credentials)
                        expect(api.post)
                            .toHaveBeenCalledWith(
                                ENDPOINTS.auth.login,
                                credentials
                            )
                    })

                it(
                    'should return the response from the API',
                    async () => {
                        const mockResponse = {
                            data: {
                                message: 'ok',
                                data: {
                                    token: 'jwt',
                                    _csrf: 'csrf-123'
                                }
                            }
                        }
                        vi.mocked(api.post)
                            .mockResolvedValueOnce(mockResponse)

                        const result = await login({
                            email: 'user@example.com',
                            password: 'Test@1234',
                            remember: false
                        })
                        expect(result).toEqual(mockResponse.data.data)
                    })
            })

        // ==================== signup ====================
        describe(
            'signup',
            () => {
                it(
                    'should POST to /auth/signup with user data',
                    async () => {
                        const userData = {
                            firstName: 'John',
                            lastName: 'Doe',
                            email: 'john@example.com',
                            password: 'Test@1234',
                            acceptTerms: true,
                            termsVersion: '2026-04-28',
                            privacyVersion: '2026-12-09',
                            acceptReminderEmails: false
                        }
                        vi.mocked(api.post)
                            .mockResolvedValueOnce({
                                data: {
                                    message: 'ok',
                                    data: { user: {} }
                                }
                            })

                        await signup(userData)
                        expect(api.post)
                            .toHaveBeenCalledWith(
                                ENDPOINTS.auth.signup,
                                userData
                            )
                    })
            })

        // ==================== accept terms and unsubscribe ====================
        describe(
            'acceptTerms and unsubscribeReminders',
            () => {
                it(
                    'should POST both versions to /auth/accept-terms',
                    async () => {
                        setCsrfToken('token')
                        const payload = {
                            acceptTerms: true as const,
                            termsVersion: '2026-04-28',
                            privacyVersion: '2026-12-09',
                            acceptReminderEmails: true
                        }
                        vi.mocked(api.post)
                            .mockResolvedValueOnce({
                                data: {
                                    message: 'ok',
                                    data: { user: {} }
                                }
                            })

                        await acceptTerms(payload)

                        expect(api.post).toHaveBeenCalledWith(
                            ENDPOINTS.auth.acceptTerms,
                            payload
                        )
                    })

                it(
                    'should POST the token to /auth/reminders/unsubscribe',
                    async () => {
                        vi.mocked(api.post).mockResolvedValueOnce({})

                        await unsubscribeReminders('abc')

                        expect(api.post).toHaveBeenCalledWith(
                            ENDPOINTS.auth.unsubscribeReminders,
                            { token: 'abc' }
                        )
                    })
            })

        // ==================== logout ====================
        describe(
            'logout',
            () => {
                it(
                    'should POST /auth/logout with the token it already has',
                    async () => {
                        setCsrfToken('token-in-memory')
                        vi.mocked(api.post)
                            .mockResolvedValueOnce({})

                        await logout()
                        expect(api.get).not.toHaveBeenCalled()
                        expect(api.post)
                            .toHaveBeenCalledWith(ENDPOINTS.auth.logout)
                    })

                it(
                    'should fetch a CSRF token first when none is in memory',
                    async () => {
                        clearCsrfToken()
                        vi.mocked(api.get)
                            .mockResolvedValueOnce({
                                data: {
                                    message: 'ok',
                                    data: { _csrf: 'fresh-token' }
                                }
                            })
                        vi.mocked(api.post)
                            .mockResolvedValueOnce({})

                        await logout()
                        expect(api.get)
                            .toHaveBeenCalledWith(ENDPOINTS.auth.refresh)
                        expect(getCsrfToken()).toBe('fresh-token')
                        expect(api.post)
                            .toHaveBeenCalledWith(ENDPOINTS.auth.logout)
                    })
            })

        // ==================== refresh ====================
        describe(
            'refresh',
            () => {
                it(
                    'should GET /auth/refresh',
                    async () => {
                        vi.mocked(api.get)
                            .mockResolvedValueOnce({
                                data: {
                                    message: 'ok',
                                    data: { _csrf: 'token-abc' }
                                }
                            })

                        await refresh()
                        expect(api.get)
                            .toHaveBeenCalledWith(ENDPOINTS.auth.refresh)
                    })
            })

        // ==================== getMe ====================
        describe(
            'getMe',
            () => {
                it(
                    'should GET /auth/me',
                    async () => {
                        const mockUser = {
                            id: '1',
                            firstName: 'John',
                            lastName: 'Doe',
                            username: 'johndoe',
                            email: 'john@example.com',
                            role: 'USER'
                        }
                        vi.mocked(api.get)
                            .mockResolvedValueOnce({
                                data: {
                                    message: 'ok',
                                    data: { user: mockUser }
                                }
                            })

                        await getMe()
                        expect(api.get)
                            .toHaveBeenCalledWith(ENDPOINTS.auth.me)
                    })
            })
    })
