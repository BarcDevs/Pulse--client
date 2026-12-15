// @vitest-environment node
import {
    describe,
    expect,
    it
} from 'vitest'

import nextConfig from '../../next.config'

describe('Sentry bundle size', () => {
    // false removes the SDK's debug logging code from the browser bundle
    it('builds Sentry without its debug logging', () => {
        expect(nextConfig.compiler?.define?.__SENTRY_DEBUG__).toBe(false)
    })
})
