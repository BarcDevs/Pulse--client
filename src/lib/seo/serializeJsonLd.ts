/** JSON for a `<script type="application/ld+json">` tag. `<` becomes
 * `\u003c` so no value can close the tag and start markup of its own */
export const serializeJsonLd = (data: object): string =>
    JSON.stringify(data).replace(/</g, '\\u003c')
