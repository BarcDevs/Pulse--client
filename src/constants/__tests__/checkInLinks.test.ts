import { describe, expect, it } from 'vitest'

import { getHeaderConfig } from '@/constants/config/getHeaderConfig'
import { footerQuickLinks } from '@/constants/footerLinks'
import { mainNavItems } from '@/constants/navigationItems'
import { LEGACY_CHECK_IN_ROUTES, ROUTES } from '@/constants/routes'

import { checkInLocales } from '@/locales/checkInLocales'
import { globalLocales } from '@/locales/globalLocales'

describe('links to the check-in page', () => {
    it('points the navigation at it', () => {
        const item = mainNavItems.find(
            ({ labelKey }) => labelKey === globalLocales.nav.sidebar.dailyCheckIn
        )

        expect(item?.href).toBe(ROUTES.CHECK_IN_NEW)
    })

    it('points the footer at it and at no old address', () => {
        const hrefs = footerQuickLinks.map(({ href }) => href)

        expect(hrefs).toContain(ROUTES.CHECK_IN_NEW)
        expect(hrefs).not.toContain(LEGACY_CHECK_IN_ROUTES[0])
    })

    it('gives it the check-in header', () => {
        expect(getHeaderConfig('check-in/new')).toEqual({
            title: checkInLocales.pageTitle,
            subtitle: checkInLocales.pageSubtitle
        })
    })
})
