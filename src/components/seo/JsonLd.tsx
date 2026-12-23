import { serializeJsonLd } from '@/lib/seo/serializeJsonLd'

type JsonLdProps = {
    data: object
}

export const JsonLd = ({ data }: JsonLdProps) =>
    <script
        type={'application/ld+json'}
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
