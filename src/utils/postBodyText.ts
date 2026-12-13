// The editor writes every space as &nbsp;, which stops long lines from wrapping
export const normalizeSpaces = (html: string) =>
    html.replace(/&nbsp;/g, ' ')

// The text a reader sees: what the body length limit counts
export const stripHtmlTags = (html: string) =>
    normalizeSpaces(html.replace(/<[^>]*>/g, ''))
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, '\'')
        .trim()
