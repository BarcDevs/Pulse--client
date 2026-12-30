import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'

import {
    mockApiFallback,
    mockUser,
    setEnglishLocale
} from '../helpers/mockApi'

const guestUser = {
    ...mockUser,
    id: 'guest-1',
    firstName: 'Guest',
    lastName: 'Guest',
    username: 'guest_abc',
    isGuest: true
}

const checkIn = {
    id: 'ci-1',
    userId: 'guest-1',
    checkInDate: '2026-11-02T00:00:00.000Z',
    moodScore: 6,
    painLevel: 3,
    energyLevel: 7,
    activities: [],
    insightsStatus: 'ready',
    insights: [{
        id: 'in-1',
        checkInId: 'ci-1',
        type: 'MOTIVATIONAL',
        title: 'Steady start',
        content: 'Showing up today is the hard part.',
        userId: 'guest-1',
        classification: 'x',
        priority: 'normal',
        createdAt: '2026-11-02T10:00:00.000Z'
    }],
    createdAt: '2026-11-02T10:00:00.000Z',
    updatedAt: '2026-11-02T10:00:00.000Z'
}

const json = (status: number, data: unknown) => ({
    status,
    contentType: 'application/json',
    body: JSON.stringify({ success: status < 400, data })
})

type Options = {
    guestStatus?: number
    checkInPostStatus?: number
    upgradeStatus?: number
    checkIns?: unknown[]
}

const mockGuestApi = async (
    page: Page,
    {
        guestStatus = 201,
        checkInPostStatus = 201,
        upgradeStatus = 200,
        checkIns = [checkIn]
    }: Options = {}
) => {
    let isUpgraded = false

    await setEnglishLocale(page)
    await mockApiFallback(page)
    await page.route('**/api/*/auth/guest', (route) =>
        route.fulfill(json(guestStatus, {
            user: guestUser,
            _csrf: 'guest-csrf'
        })))
    await page.route('**/api/*/auth/me', (route) =>
        route.fulfill(json(200, {
            user: { ...guestUser, isGuest: !isUpgraded }
        })))
    await page.route(/\/api\/[^/]+\/check-in(\?.*)?$/, (route) =>
        route.fulfill(
            route.request().method() === 'POST'
                ? json(checkInPostStatus, checkIn)
                : json(200, checkIns)
        ))
    await page.route('**/api/*/auth/guest/upgrade', (route) => {
        isUpgraded = upgradeStatus < 400
        return route.fulfill(json(upgradeStatus, {
            user: { ...guestUser, isGuest: false },
            _csrf: 'new-csrf'
        }))
    })
}

// Submit stays off until the guest picks both scores the server requires
const chooseMoodAndPain = async (page: Page) => {
    for (const index of [0, 1]) {
        await page.getByRole('slider').nth(index).focus()
        await page.keyboard.press('ArrowRight')
    }
}

const fillAndSubmitCheckIn = async (page: Page) => {
    await chooseMoodAndPain(page)
    await page.getByTestId('guest-check-in-submit').click()
}

const fillSaveForm = async (page: Page, confirmation = 'Sm0keTest!x') => {
    await page.locator('input[type="email"]').fill('me@example.com')
    await page.locator('input[type="password"]').first().fill('Sm0keTest!x')
    await page.locator('input[type="password"]').last().fill(confirmation)
}

test.describe('Guest mode', () => {
    test('/start shows the check-in without any login', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/start')

        await expect(page.getByTestId('guest-check-in-submit')).toBeVisible()
        await expect(page.getByRole('slider').first()).toBeVisible()
    })

    test('the sample block leaves the first slider in view on a small phone', async ({ page }) => {
        await mockGuestApi(page)
        await page.setViewportSize({ width: 390, height: 664 })
        await page.goto('/start')

        const block = await page.getByTestId('guest-sample-block').boundingBox()

        expect(block?.height).toBeLessThanOrEqual(160)
        await expect(page.getByRole('slider').first()).toBeInViewport({ ratio: 1 })
    })

    test('both guest screens say guest mode, the check-in links to login', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/start')

        await expect(page.getByText('Guest mode')).toBeVisible()
        await expect(page.getByTestId('guest-login-prompt').getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/login')

        await fillAndSubmitCheckIn(page)

        await expect(page).toHaveURL(/\/start\/result/)
        await expect(page.getByText('Guest mode')).toBeVisible()
        await expect(page.getByTestId('guest-sample-week').first()).toBeVisible()
        await expect(page.getByTestId('guest-save-open')).toBeVisible()
    })

    test('a guest picks energy, it is sent and drawn', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/start')

        await page.getByRole('button', { name: /להוסיף פרטים|Add more/ }).click()
        await expect(page.getByRole('slider')).toHaveCount(3)
        await page.getByRole('slider').nth(2).focus()
        await page.keyboard.press('ArrowRight')

        const request = page.waitForRequest((r) =>
            r.method() === 'POST' && /\/check-in$/.test(r.url()))
        await chooseMoodAndPain(page)
        await page.getByTestId('guest-check-in-submit').click()

        expect((await request).postDataJSON().energyLevel).toBe(6)
        await expect(page.getByTestId('guest-sample-week').locator('polyline')).toHaveCount(3)
    })

    test('a failed start shows a retry that opens the check-in', async ({ page }) => {
        let attempts = 0
        await mockGuestApi(page)
        await page.route('**/api/*/auth/guest', (route) => {
            attempts++
            return route.fulfill(
                attempts === 1
                    ? json(500, null)
                    : json(201, { user: guestUser, _csrf: 'guest-csrf' })
            )
        })
        await page.goto('/start')

        const retryButton = page.getByRole('button', { name: 'Try again' })
        await expect(retryButton).toBeVisible()
        await retryButton.click()

        await expect(page.getByTestId('guest-check-in-submit')).toBeVisible()
    })

    test('submitting shows the result with the AI insight', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/start')
        await fillAndSubmitCheckIn(page)

        await expect(page).toHaveURL(/\/start\/result/)
        await expect(page.getByText('Showing up today is the hard part.')).toBeVisible()
    })

    test('a mistyped password confirmation stops the upgrade', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/start')
        await fillAndSubmitCheckIn(page)
        await page.getByTestId('guest-save-open').click()

        await fillSaveForm(page, 'Sm0keTest!y')
        await page.getByTestId('upgradeGuest-submit').click()

        await expect(page.getByText('The passwords do not match')).toBeVisible()
        await expect(page).toHaveURL(/\/start\/result/)
    })

    test('saving with email and password upgrades and opens the dashboard', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/start')
        await fillAndSubmitCheckIn(page)
        await page.getByTestId('guest-save-open').click()

        await fillSaveForm(page)
        await page.getByTestId('upgradeGuest-submit').click()

        await expect(page).toHaveURL(/\/dashboard/)
    })

    test('an email that already has an account shows a message', async ({ page }) => {
        await mockGuestApi(page, { upgradeStatus: 409 })
        await page.goto('/start')
        await fillAndSubmitCheckIn(page)
        await page.getByTestId('guest-save-open').click()

        await fillSaveForm(page)
        await page.getByTestId('upgradeGuest-submit').click()

        await expect(page.getByText('This email already has an account')).toBeVisible()
        await expect(page).toHaveURL(/\/start\/result/)
    })

    test('the email-taken message links to the login page, which a guest can use', async ({ page }) => {
        await mockGuestApi(page, { upgradeStatus: 409 })
        await page.goto('/start')
        await fillAndSubmitCheckIn(page)
        await page.getByTestId('guest-save-open').click()

        await fillSaveForm(page)
        await page.getByTestId('upgradeGuest-submit').click()
        await page.getByRole('link', { name: 'Log in' }).click()

        await expect(page).toHaveURL(/\/login/)
        await expect(page.getByTestId('login-submit')).toBeVisible()
    })

    test('the Google button in the save prompt goes to Google sign-in', async ({ page }) => {
        await mockGuestApi(page)
        await page.route('**/auth/google*', (route) => route.fulfill({
            status: 200,
            contentType: 'text/html',
            body: 'google'
        }))
        await page.goto('/start')
        await fillAndSubmitCheckIn(page)
        await page.getByTestId('guest-save-open').click()
        await page.getByTestId('guest-google').click()

        await expect(page).toHaveURL(/\/auth\/google/)
    })

    test('hitting the guest limit opens the save prompt', async ({ page }) => {
        await mockGuestApi(page, { checkInPostStatus: 403 })
        await page.goto('/start')
        await fillAndSubmitCheckIn(page)

        await expect(page.getByText('You have used the free check-ins')).toBeVisible()
    })

    test('a signed-in visitor on /start goes to the dashboard', async ({ page }) => {
        await mockGuestApi(page, { guestStatus: 409 })
        await page.goto('/start')

        await expect(page).toHaveURL(/\/dashboard/)
    })

    test('a guest on a protected page is sent back to the result', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/dashboard')

        await expect(page).toHaveURL(/\/start\/result/)
    })

    test('a guest with no check-in is sent back to /start', async ({ page }) => {
        await mockGuestApi(page, { checkIns: [] })
        await page.goto('/start/result')

        await expect(page).toHaveURL(/\/start$/)
        await expect(page.getByTestId('guest-check-in-submit')).toBeVisible()
    })

    test('the converted user stays on the dashboard', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/start')
        await fillAndSubmitCheckIn(page)
        await page.getByTestId('guest-save-open').click()

        await fillSaveForm(page)
        await page.getByTestId('upgradeGuest-submit').click()

        await expect(page).toHaveURL(/\/dashboard/)
        await page.waitForTimeout(1500)
        await expect(page).toHaveURL(/\/dashboard/)
    })

    test('neither guest saving nor its window asks for consent', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/start')

        await expect(page.getByText('Sending means you agree to the use of AI')).toBeVisible()

        await fillAndSubmitCheckIn(page)
        await page.getByTestId('guest-save-open').click()

        await expect(page.getByTestId('guest-google')).toBeVisible()
        await expect(page.getByRole('dialog').getByRole('checkbox')).toHaveCount(0)
        await expect(page.getByTestId('guest-google')).toBeEnabled()
    })

    test('the signup form has no consent checkbox', async ({ page }) => {
        await mockGuestApi(page)
        await page.goto('/signup')

        await expect(page.locator('form').first()).toBeVisible()
        await expect(page.getByRole('checkbox')).toHaveCount(0)
    })
})
