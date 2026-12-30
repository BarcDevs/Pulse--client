import {
    describe,
    expect,
    it
} from 'vitest'

import { createUpgradeGuestSchema } from '@/validations/forms/upgradeGuestSchema'

import { mockLocales } from './mockLocales'

const upgradeGuestSchema = createUpgradeGuestSchema(mockLocales)

const valid = {
    email: 'john@example.com',
    password: 'Test@1357',
    confirmPassword: 'Test@1357'
}

describe('upgradeGuestSchema', () => {
    it('accepts matching passwords', () => {
        expect(upgradeGuestSchema.safeParse(valid).success).toBe(true)
    })

    it.each([
        '',
        'Test@1358'
    ])('rejects the confirmation "%s"', (confirmPassword) => {
        const result = upgradeGuestSchema.safeParse({
            ...valid,
            confirmPassword
        })

        expect(result.error?.issues[0]?.path).toEqual(['confirmPassword'])
    })
})
