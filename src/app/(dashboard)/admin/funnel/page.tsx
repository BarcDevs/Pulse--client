import type { Metadata } from 'next'

import { FunnelPageContent }
    from '@/components/admin/funnel/FunnelPageContent'

import { appSettings } from '@/config/appSettings'

export const metadata: Metadata = {
    title: `Referral funnel - ${appSettings.brandName}`,
    robots: { index: false, follow: false }
}

const FunnelPage = () => (
    <FunnelPageContent/>
)

export default FunnelPage
