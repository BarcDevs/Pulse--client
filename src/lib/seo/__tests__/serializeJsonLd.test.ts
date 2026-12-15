import {
    describe,
    expect,
    it
} from 'vitest'

import { serializeJsonLd } from '@/lib/seo/serializeJsonLd'

describe('serializeJsonLd', () => {
    it('escapes < so a value cannot close the script tag', () => {
        const json = serializeJsonLd({ name: '</script><script>alert(1)</script>' })

        expect(json).not.toContain('<')
        expect(JSON.parse(json)).toEqual({ name: '</script><script>alert(1)</script>' })
    })
})
