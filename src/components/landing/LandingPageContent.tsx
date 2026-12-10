import { Footer } from '@/components/shared/footer/Footer'

import { MAIN_CONTENT_ID } from '@/constants/accessibility'

import { LandingNav } from './navbar/LandingNav'
import { CTASection } from './sections/cta/CTASection'
import { FeaturesSection } from './sections/features/FeaturesSection'
import { HeroSection } from './sections/hero/HeroSection'
import { HowItWorksSection } from './sections/howItWorks/HowItWorksSection'

export const LandingPageContent = () => (
    <div className={'min-h-screen bg-surface-page'}>
        <LandingNav/>

        <main
            id={MAIN_CONTENT_ID}
            tabIndex={-1}
            className={'outline-none'}
        >
            <HeroSection/>
            <FeaturesSection/>
            <HowItWorksSection/>
            <CTASection/>
        </main>

        <Footer showQuickLinks={false}/>
    </div>
)
