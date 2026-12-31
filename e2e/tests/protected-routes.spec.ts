import { expect, test } from '@playwright/test'

import {
    mockApiFallback,
    mockUnauthenticated,
    setEnglishLocale
} from '../helpers/mockApi'

// Signed-in only: listed in protectedRoutes, covered by a listed prefix,
// or redirected to such a page by next.config.ts
const PROTECTED = [
    '/dashboard',
    '/check-in/new',
    '/check-in',
    '/daily-checkin',
    '/profile',
    '/insights',
    '/progress',
    '/community'
]

test.describe('Protected routes', () => {
    test.beforeEach(async ({ page }) => {
        await setEnglishLocale(page)
        await mockApiFallback(page)
        await mockUnauthenticated(page)
    })

    for (const route of PROTECTED) {
        test(`redirects unauthenticated user from ${route} to /login`, async ({ page }) => {
            await page.goto(route)
            await expect(page).toHaveURL(/\/login/, { timeout: 10_000 })
        })
    }
})
