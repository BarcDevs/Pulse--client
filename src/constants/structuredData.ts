export const SCHEMA_ORG_CONTEXT = 'https://schema.org'

/** schema.org JSON-LD keywords, which start with `@` and so can't be bare keys */
export const SCHEMA_KEY = {
    context: '@context',
    type: '@type',
    graph: '@graph',
    id: '@id'
} as const

export const SCHEMA_TYPE = {
    organization: 'Organization',
    webSite: 'WebSite'
} as const

export const SITE_LANGUAGES = ['he-IL', 'en-US']

export const LOGO_PATH = '/icon-512.png'
