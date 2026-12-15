import {
    describe,
    expect,
    it
} from 'vitest'

import { buildTrustedTypesReportOnlyPolicy } from '@/lib/security/buildTrustedTypesReportOnlyPolicy'

const productionDsn =
    'https://94ccf213e00340996348fa63f2605456@o4506954726703104.ingest.us.sentry.io/4506954741055488'

describe('buildTrustedTypesReportOnlyPolicy', () => {
    it('requires trusted types for scripts', () => {
        expect(buildTrustedTypesReportOnlyPolicy(productionDsn))
            .toContain("require-trusted-types-for 'script'")
    })

    it('reports to the Sentry security endpoint of the DSN', () => {
        expect(buildTrustedTypesReportOnlyPolicy(productionDsn))
            .toContain('report-uri https://o4506954726703104.ingest.us.sentry.io/api/4506954741055488/security/')
    })

    it('adds no report-uri without a usable DSN', () => {
        expect(buildTrustedTypesReportOnlyPolicy(''))
            .toBe("require-trusted-types-for 'script'")
    })
})
