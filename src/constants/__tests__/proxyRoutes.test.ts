import { describe, expect, it } from 'vitest'

import {
    authRoutes,
    protectedRoutes
} from '@/constants/proxyRoutes'
import { LEGACY_CHECK_IN_ROUTES, ROUTES } from '@/constants/routes'

describe('protectedRoutes', () => {
    it('includes core authenticated routes', () => {
        const expected = [
            ROUTES.DASHBOARD,
            ROUTES.PROFILE,
            LEGACY_CHECK_IN_ROUTES[0],
            ROUTES.INSIGHTS,
            ROUTES.PROGRESS,
            ROUTES.CHAT,
            ROUTES.COMMUNITY,
            ROUTES.RECOVERY_GOALS
        ]
        expected.forEach((route) => {
            expect(protectedRoutes).toContain(route)
        })
    })
})

describe('authRoutes', () => {
    it('includes login and signup', () => {
        expect(authRoutes).toContain(ROUTES.LOGIN)
        expect(authRoutes).toContain(ROUTES.SIGNUP)
    })
})
