export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    VERIFY: '/verify',
    START: '/start',
    START_RESULT: '/start/result',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
    CHECK_IN_NEW: '/check-in/new',
    DASHBOARD: '/dashboard',
    FORUM_CREATE: '/forum/posts/create',
    COMMUNITY: '/community',
    INSIGHTS: '/insights',
    CHAT: '/chat',
    PROFILE: '/profile',
    PROFILE_SETTINGS: '/profile/settings',
    RECOVERY_GOALS: '/recovery-goals',
    CONTACT_SUPPORT: '/contact-support',
    PROGRESS: '/progress',
    ADMIN_FUNNEL: '/admin/funnel',
    STATUS: '/status',
    NETWORK_ERROR: '/network-error',
    LOGOUT: '/logout',
    HELP: '/help',
    ABOUT: '/about',
    SUPPORT: '/support',
    PRIVACY: '/privacy',
    TERMS: '/terms',
    ACCESSIBILITY: '/accessibility',
    UNSUBSCRIBE: '/unsubscribe',
    loginWithRedirect: (redirect: string) =>
        `/login?redirect=${encodeURIComponent(redirect)}`,
    communityPost: (postId: string) =>
        `/community/post/${postId}`
} as const

// Old check-in addresses, redirected to CHECK_IN_NEW. The first one also
// guards /check-in/new as a protected prefix
export const LEGACY_CHECK_IN_ROUTES = [
    '/check-in',
    '/daily-checkin'
] as const
