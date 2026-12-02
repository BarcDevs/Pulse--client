const dayInMs = 24 * 60 * 60 * 1000

const startOfDay = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()

// "Today", "Yesterday", then a short date, in the user's locale
export const formatChatDate = (
    isoDate: string,
    locale: string,
    now: Date = new Date()
) => {
    const date = new Date(isoDate)
    const daysAgo = Math.round(
        (startOfDay(now) - startOfDay(date)) / dayInMs
    )

    if (daysAgo === 0 || daysAgo === 1) {
        const relative = new Intl.RelativeTimeFormat(
            locale,
            { numeric: 'auto' }
        )
        const label = relative.format(-daysAgo, 'day')

        return label.charAt(0).toLocaleUpperCase(locale) + label.slice(1)
    }

    return date.toLocaleDateString(
        locale,
        {
            month: 'short',
            day: 'numeric'
        }
    )
}
