import { getCspReportUri } from '@/lib/security/getCspReportUri'

/** Report-only policy that asks the browser to report every DOM XSS sink
 * (innerHTML, script src and the like) written with a plain string. It blocks
 * nothing: it collects the violations Next, React, Sentry and our own code
 * would hit, so `require-trusted-types-for` can be enforced later in the main
 * policy once the reports are clean. Reports go to the same Sentry endpoint
 * as the enforced policy's */
export const buildTrustedTypesReportOnlyPolicy = (sentryDsn: string): string => {
    const reportUri = getCspReportUri(sentryDsn)
    const directives = [
        "require-trusted-types-for 'script'",
        ...(reportUri ? [`report-uri ${reportUri}`] : [])
    ]

    return directives.join('; ')
}
