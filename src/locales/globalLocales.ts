export const globalLocales = {
    a11y: {
        showPassword: 'global.a11y.showPassword',
        hidePassword: 'global.a11y.hidePassword',
        edit: 'global.a11y.edit',
        moreActions: 'global.a11y.moreActions',
        dismiss: 'global.a11y.dismiss',
        sendMessage: 'global.a11y.sendMessage',
        uploadPhoto: 'global.a11y.uploadPhoto'
    },
    nav: {
        help: 'global.nav.help',
        about: 'global.nav.about',
        sidebar: {
            dashboard: 'global.nav.sidebar.dashboard',
            dailyCheckIn: 'global.nav.sidebar.dailyCheckIn',
            progress: 'global.nav.sidebar.progress',
            recoveryGoals: 'global.nav.sidebar.recoveryGoals',
            insights: 'global.nav.sidebar.insights',
            community: 'global.nav.sidebar.community',
            chat: 'global.nav.sidebar.chat',
            profile: 'global.nav.sidebar.profile',
            settings: 'global.nav.sidebar.settings',
            logout: 'global.nav.sidebar.logout',
            more: 'global.nav.sidebar.more'
        }
    },
    footer: {
        brandTagline: 'global.footer.brandTagline',
        quickLinksTitle: 'global.footer.quickLinksTitle',
        legalTitle: 'global.footer.legalTitle',
        socialTitle: 'global.footer.socialTitle',
        copyright: 'global.footer.copyright',
        support: 'global.footer.support',
        privacy: 'global.footer.privacy',
        terms: 'global.footer.terms',
        links: {
            quick: {
                dailyCheckIn: 'global.footer.links.quick.dailyCheckIn',
                progress: 'global.footer.links.quick.progress',
                communityForum: 'global.footer.links.quick.communityForum',
                insights: 'global.footer.links.quick.insights'
            },
            legal: {
                privacyPolicy: 'global.footer.links.legal.privacyPolicy',
                termsOfService: 'global.footer.links.legal.termsOfService',
                accessibility: 'global.footer.links.legal.accessibility'
            },
            support: {
                helpCenter: 'global.footer.links.support.helpCenter',
                contactUs: 'global.footer.links.support.contactUs'
            }
        }
    },
    layout: {
        header: {
            searchPlaceholder: 'global.layout.header.searchPlaceholder',
            notificationsAria: 'global.layout.header.notificationsAria'
        },
        headerItems: {
            healthOverview: 'global.layout.headerItems.healthOverview',
            aiChat: 'global.layout.headerItems.aiChat',
            safeSpace: 'global.layout.headerItems.safeSpace'
        }
    },
    pageSubtitles: {
        community: {
            title: 'global.pageSubtitles.community.title',
            subtitle: 'global.pageSubtitles.community.subtitle'
        },
        insights: {
            title: 'global.pageSubtitles.insights.title',
            subtitle: 'global.pageSubtitles.insights.subtitle',
            badge: 'global.pageSubtitles.insights.badge'
        },
        profile: {
            title: 'global.pageSubtitles.profile.title',
            subtitle: 'global.pageSubtitles.profile.subtitle'
        }
    },
    landing: {
        buttons: {
            signUp: 'global.landing.buttons.signUp',
            login: 'global.landing.buttons.login'
        }
    },
    shared: {
        download: 'common.download',
        share: 'common.share',
        retry: 'common.retry',
        pickDate: 'common.pickDate'
    },
    errors: {
        errorPage: {
            badge: 'global.errors.errorPageTexts.badge',
            mainHeading: 'global.errors.errorPageTexts.mainHeading',
            subHeading: 'global.errors.errorPageTexts.subHeading',
            description: 'global.errors.errorPageTexts.description',
            tryRefreshingBtn: 'global.errors.errorPageTexts.tryRefreshingBtn',
            contactSupportBtn: 'global.errors.errorPageTexts.contactSupportBtn',
            crisisNoticeStart: 'global.errors.errorPageTexts.crisisNoticeStart',
            journalSavedTitle: 'global.errors.errorPageTexts.journalSavedTitle',
            journalSavedDesc: 'global.errors.errorPageTexts.journalSavedDesc',
            systemHealthTitle: 'global.errors.errorPageTexts.systemHealthTitle',
            systemHealthDesc: 'global.errors.errorPageTexts.systemHealthDesc',
            autoRecoveryTitle: 'global.errors.errorPageTexts.autoRecoveryTitle',
            autoRecoveryDesc: 'global.errors.errorPageTexts.autoRecoveryDesc',
            getSupport: 'global.errors.errorPageTexts.getSupport'
        },
        notFoundPage: {
            badgeLabel: 'global.errors.notFoundPageTexts.badgeLabel',
            mainHeading: 'global.errors.notFoundPageTexts.mainHeading',
            description: 'global.errors.notFoundPageTexts.description',
            returnDashboardBtn: 'global.errors.notFoundPageTexts.returnDashboardBtn',
            previousPageBtn: 'global.errors.notFoundPageTexts.previousPageBtn',
            resourceCenterLabel: 'global.errors.notFoundPageTexts.resourceCenterLabel',
            dailyJournalLink: 'global.errors.notFoundPageTexts.dailyJournalLink',
            supportHubLabel: 'global.errors.notFoundPageTexts.supportHubLabel',
            groupMeetingsLink: 'global.errors.notFoundPageTexts.groupMeetingsLink'
        },
        networkErrorPage: {
            title: 'global.errors.networkErrorPageTexts.title',
            description: 'global.errors.networkErrorPageTexts.description',
            tryAgainBtn: 'global.errors.networkErrorPageTexts.tryAgainBtn',
            checkStatusBtn: 'global.errors.networkErrorPageTexts.checkStatusBtn',
            supportMessage: 'global.errors.networkErrorPageTexts.supportMessage'
        },
        inline: {
            title: 'global.errors.inlineErrorTexts.title',
            generic: 'global.errors.inlineErrorTexts.generic',
            network: 'global.errors.inlineErrorTexts.network',
            tryAgainBtn: 'global.errors.inlineErrorTexts.tryAgainBtn'
        }
    }
} as const

/**
 * Maps the server's stable error `code` (src/constants/errorCodes.ts on the
 * server, fixed enum) to its translation key. Never key off `error`/`message`
 * — those are English diagnostics only and not stable across server changes.
 */
export const apiErrorLocales = {
    AUTH_GENERIC: 'apiErrors.AUTH_GENERIC',
    AUTH_CREDENTIALS: 'apiErrors.AUTH_CREDENTIALS',
    AUTH_UNAUTHORIZED: 'apiErrors.AUTH_UNAUTHORIZED',
    AUTH_FORBIDDEN: 'apiErrors.AUTH_FORBIDDEN',
    AUTH_TERMS_REQUIRED: 'apiErrors.AUTH_TERMS_REQUIRED',
    AUTH_RESET_PASSWORD: 'apiErrors.AUTH_RESET_PASSWORD',
    AUTH_CONFLICT: 'apiErrors.AUTH_CONFLICT',
    AUTH_OAUTH: 'apiErrors.AUTH_OAUTH',
    NOT_FOUND: 'apiErrors.NOT_FOUND',
    CONFLICT: 'apiErrors.CONFLICT',
    VALIDATION_GENERIC: 'apiErrors.VALIDATION_GENERIC',
    VALIDATION_OTP: 'apiErrors.VALIDATION_OTP',
    VALIDATION_ZOD: 'apiErrors.VALIDATION_ZOD',
    INTERNAL_ERROR: 'apiErrors.INTERNAL_ERROR'
} as const satisfies Record<string, string>
