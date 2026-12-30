import * as Sentry from '@sentry/nextjs'

import { sentryDataCollection } from '@/lib/sentry/dataCollection'
import { scrubBreadcrumb } from '@/lib/sentry/scrubBreadcrumb'
import { scrubEvent } from '@/lib/sentry/scrubEvent'
import { scrubSpan } from '@/lib/sentry/scrubSpan'

// Exposes the component tree, props, hooks and render timing to coding agents.
// require, not import: it must stay out of production builds.
if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('react-devtools-cdt-mcp/register')
}

Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    environment: process.env.NODE_ENV,
    ignoreErrors: [/Skipped ViewTransition due to document being hidden/],
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    beforeBreadcrumb: scrubBreadcrumb,
    beforeSend: scrubEvent,
    beforeSendSpan: scrubSpan,
    dataCollection: sentryDataCollection
})
