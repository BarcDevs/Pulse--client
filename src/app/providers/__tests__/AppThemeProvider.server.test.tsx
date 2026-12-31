// @vitest-environment node
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { AppThemeProvider } from '@/app/providers/AppThemeProvider'

describe('AppThemeProvider server render', () => {
    // next-themes writes the nonce in the server render only
    it('passes the CSP nonce to the script that sets the theme before paint', () => {
        const html = renderToString(
            <AppThemeProvider nonce={'abc123'}>
                <span/>
            </AppThemeProvider>
        )

        expect(html).toMatch(/<script[^>]* nonce="abc123"/)
    })
})
