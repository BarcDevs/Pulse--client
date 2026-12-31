import { expect, test } from '@playwright/test'

import { signupAndLogin } from './helpers'

test.describe('real-server smoke', () => {
    test('signup, login, check-in, dashboard', async ({ page }) => {
        await signupAndLogin(page)

        await expect(page.getByTestId('check-in-prompt')).toBeVisible()

        await page.goto('/check-in/new')
        // Save waits for mood and pain to be chosen
        for (const index of [0, 1]) {
            await page.getByRole('slider').nth(index).press('ArrowRight')
        }
        await page.getByTestId('check-in-submit').click()

        await page.goto('/dashboard')
        await expect(page.getByTestId('check-in-prompt')).not.toBeVisible()
    })
})
