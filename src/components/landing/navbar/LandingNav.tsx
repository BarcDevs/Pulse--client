import { AccessibilityMenu } from '@/components/accessibility/AccessibilityMenu'
import { Logo } from '@/components/shared/brand/Logo'

import { LandingMobileNav } from './LandingMobileNav'
import { NavAuthLinks } from './NavAuthLinks'
import { NavLinks } from './NavLinks'

export const LandingNav = () => (
    <header className={'sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-surface-card/90 px-6 backdrop-blur-md md:px-12'}>
        <Logo/>

        <NavLinks/>

        <div className={'flex items-center gap-1 md:gap-3'}>
            <NavAuthLinks className={'hidden md:flex'}/>
            <AccessibilityMenu/>
            <LandingMobileNav/>
        </div>
    </header>
)
