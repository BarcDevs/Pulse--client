import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

import bundleAnalyzer from '@next/bundle-analyzer'

import { LEGACY_CHECK_IN_ROUTES, ROUTES } from './src/constants/routes'
import {
    minuteInMs,
    secondInMs,
    yearInMs
} from './src/constants/time'
import packageJson from './package.json'

const withNextIntl = createNextIntlPlugin('./src/lib/language/request.ts')

const withBundleAnalyzer = bundleAnalyzer({
    enabled: process.env.ANALYZE === 'true'
})

// HSTS max-age is in seconds
const HSTS_MAX_AGE_SECONDS = (2 * yearInMs) / secondInMs

// Files in public/logos and public/assets keep their names, so browsers
// may keep them a year. Never replace one in place: give the new version a
// new file name, or visitors keep seeing the old one
const STATIC_ASSET_MAX_AGE_SECONDS = yearInMs / secondInMs
const STATIC_ASSET_HEADERS = [
    {
        key: 'Cache-Control',
        value: `public, max-age=${STATIC_ASSET_MAX_AGE_SECONDS}`
    }
]

// The Content-Security-Policy is not here: it carries a per-request nonce, so
// src/proxy.ts sets it (see src/lib/security/buildContentSecurityPolicy.ts).
// X-Frame-Options covers browsers that ignore the policy's frame-ancestors
const SECURITY_HEADERS = [
    // Two years with preload, the values the HSTS preload list requires.
    // The preload token alone changes nothing: the domain joins the list
    // only once it is submitted at hstspreload.org
    {
        key: 'Strict-Transport-Security',
        value: `max-age=${HSTS_MAX_AGE_SECONDS}; includeSubDomains; preload`
    },
    // Puts the page in its own browsing context group, so a page it opens
    // (or that opens it) can't reach it through window.opener. Google
    // sign-in is a full-page redirect, not a popup, so nothing relies on it
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
    // With COOP, isolates the page's process from cross-origin documents.
    // credentialless, not require-corp: cross-origin images (Google avatars)
    // still load, just without cookies, and none of them need any. Browsers
    // that don't know credentialless (Safari) ignore the header
    { key: 'Cross-Origin-Embedder-Policy', value: 'credentialless' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    // Only share and clipboard-write are used (share buttons); everything
    // else is off so an injected script or embed can't request it
    {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), '
            + 'web-share=(self), clipboard-write=(self)'
    }
]

const nextConfig: NextConfig = {
    output: 'standalone',
    poweredByHeader: false,
    // Build version, sent with the what's new request so the server never
    // shows an entry for a client that is not live yet
    env: {
        APP_VERSION: packageJson.version
    },
    images: {
        unoptimized: true
    },
    compiler: {
        // Drops the Sentry SDK's debug logging from the bundle. It only runs
        // with Sentry.init({ debug: true }), which this app never sets
        define: {
            __SENTRY_DEBUG__: false
        }
    },
    experimental: {
        agentUpgrade: 'security',
        // The /api proxy gives up after 30 s by default, and continuing a chat
        // in another language can take up to 45 s
        proxyTimeout: minuteInMs,
        optimizePackageImports: ['radix-ui']
    },
    async headers() {
        return [
            {
                // Not /api: proxied API responses get their headers from the
                // server's helmet(), and two policies on one response conflict
                source: '/((?!api/).*)',
                headers: SECURITY_HEADERS
            },
            { source: '/logos/:path*', headers: STATIC_ASSET_HEADERS },
            { source: '/assets/:path*', headers: STATIC_ASSET_HEADERS }
        ]
    },
    // Old check-in addresses, still in bookmarks and installed home screens
    async redirects() {
        return LEGACY_CHECK_IN_ROUTES.map((source) => ({
            source,
            destination: ROUTES.CHECK_IN_NEW,
            permanent: false
        }))
    },
    async rewrites() {
        const serverUrl = process.env.SERVER_URL
            || process.env.NEXT_PUBLIC_SERVER_URL
            || 'http://localhost:4001'

        return [
            {
                source: '/api/:path*',
                destination: `${serverUrl}/api/:path*`
            }
        ]
    }
}

export default withBundleAnalyzer(withNextIntl(nextConfig))