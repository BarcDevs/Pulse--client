import type { Metadata } from 'next'

import { LandingPageContent } from '@/components/landing/LandingPageContent'
import { JsonLd } from '@/components/seo/JsonLd'

import { APP_DESCRIPTION } from '@/config/appMetadata'
import { appSettings } from '@/config/appSettings'
import { createPageMetadata } from '@/config/pagesMetadata'
import { getSiteStructuredData } from '@/config/structuredData'

export const metadata: Metadata = createPageMetadata({
    title: `${appSettings.brandName} - Recovery Tracking, Support & Wellness`,
    description: APP_DESCRIPTION,
    path: '/'
})

const Home = () =>
    <>
        <JsonLd data={getSiteStructuredData()}/>
        <LandingPageContent/>
    </>

export default Home
