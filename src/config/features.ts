export const FEATURES = {
    // Insights page - AI insights about recovery patterns
    insights: false,
    // Advanced analytics - behavioral patterns, predictions, summaries
    advancedInsights: false,
    // Recovery goals - user goals and milestones
    recoveryGoals: true,
    // Motivation feedback - personalized encouragement and recovery insights
    motivationFeedback: true,
    // Progress tracking - stats, charts, milestones
    progressInsights: true,
    // Export progress to PDF - deferred feature
    exportPdf: false,
    // Share progress - share recovery progress card as image
    shareProgress: true,
    // Community forum - post sharing and linking
    forumLinking: true,
    // Community mentors
    mentors: false,
    // Profile preferences - system privacy and notification settings
    profilePreferences: true,
    // Push/email notifications - notification delivery
    notifications: false,
    // Daily Activity Preferences section in profile
    activityPreferences: true,
    // Energy metric in wellness card (no API data yet)
    wellnessEnergy: false,
    // Dark mode theme toggle
    darkMode: false,
    // User level/badge in profile (no API data yet)
    profileLevel: false,
    // Profile image upload - deferred to scaling phase
    profileImageUpload: false,
    // Settings tabs - gated individually
    settingsNotifications: false,
    settingsPrivacy: false,
    settingsSecurity: true,
    settingsPreferences: true,
    // Footer social media links - hidden until real accounts are ready
    socialLinks: false,
    // Support page - article search (no help articles yet)
    supportSearch: false,
    // Support page - chat / care team / crisis quick-help cards (features not built)
    supportQuickHelp: false,
    // Support page - browse-by-topic cards (no help articles yet)
    supportTopics: false,
    // Chat file attachments - picker is built, but the server has no upload endpoint yet
    chatAttachments: false,
    // Chat side panel (insights, next milestone, quote) - hard-coded text, no data behind it yet
    chatInsightsPanel: false
} as const
