import { expect, Page } from '@playwright/test'

import { setEnglishLocale } from '../helpers/mockApi'

export const signupAndLogin = async (page: Page) => {
    const email = `smoke+${Date.now()}+${Math.random().toString(36).slice(2)}@pulse.test`
    const password = 'Password123!'

    await setEnglishLocale(page)

    await page.goto('/signup')
    await page.getByTestId('firstName').fill('Smoke')
    await page.getByTestId('lastName').fill('Test')
    await page.getByTestId('email').fill(email)
    await page.getByTestId('password').fill(password)
    await page.getByTestId('confirmPassword').fill(password)
    await page.getByTestId('signup-submit').click()
    await expect(page.getByTestId('signup-submit')).toBeEnabled()

    await page.goto('/login')
    await page.getByTestId('email').fill(email)
    await page.getByTestId('password').fill(password)
    const loggedIn = page.waitForResponse((response) =>
        response.url().endsWith('/auth/login') && response.ok())
    await page.getByTestId('login-submit').click()
    const login = await loggedIn
    await page.waitForURL(/\/dashboard/, { timeout: 15_000 })

    // The popup opens only from a refused action, so accept through the API
    const { data } = await login.json()
    const accepted = await page.request.post(
        login.url().replace(/login$/, 'accept-terms'),
        {
            headers: { 'x-csrf-token': data._csrf },
            data: {
                acceptTerms: true,
                termsVersion: '2026-12-01',
                privacyVersion: '2026-12-01'
            }
        }
    )
    expect(accepted.ok()).toBe(true)
    await page.reload()

    return { email, password }
}
