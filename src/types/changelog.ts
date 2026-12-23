export type ChangelogItem = {
    he: string
    en: string
}

export type ChangelogEntry = {
    version: string
    publishedAt: string
    items: ChangelogItem[]
}
