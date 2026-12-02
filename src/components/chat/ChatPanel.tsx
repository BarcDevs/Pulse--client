import { StickySidebar } from '@/components/shared/StickySidebar'

import { InsightQuoteCard } from './cards/InsightQuoteCard'
import { NextMilestoneCard } from './cards/NextMilestoneCard'
import { RecentInsightsCard } from './cards/RecentInsightsCard'

const PANEL_WIDTH = 'w-68'

// The chat area is exactly one screen tall, so the panel can only stay put while the
// page scrolls (footer) by being fixed; the spacer keeps its place in the layout
export const ChatPanel = () => (
    <>
        <div className={`hidden shrink-0 lg:block ${PANEL_WIDTH}`}/>
        <StickySidebar className={`below-header hidden h-[calc(100dvh-var(--header-offset))] end-0 shrink-0 border-s border-border bg-surface-card p-4 lg:fixed lg:block ${PANEL_WIDTH}`}>
            <div className={'space-y-4'}>
                <RecentInsightsCard/>
                <NextMilestoneCard/>
                <InsightQuoteCard/>
            </div>
        </StickySidebar>
    </>
)
