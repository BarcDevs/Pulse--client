import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

vi.hoisted(() => {
    process.env.NEXT_PUBLIC_HOSTNAME = ''
})

import { render } from '@testing-library/react'

vi.mock('@/components/landing/LandingPageContent', () => ({
    LandingPageContent: () => null
}))

import { SCHEMA_KEY, SCHEMA_TYPE } from '@/constants/structuredData'

import { getAppMetadata } from '@/config/appMetadata'

import Home from '@/app/page'

type GraphNode = Record<string, unknown>

const renderedJsonLd = () => {
    const { container } = render(<Home/>)
    const script = container.querySelector('script[type="application/ld+json"]')

    return JSON.parse(script?.textContent ?? '{}') as Record<string, GraphNode[]>
}

const nodeOfType = (type: string) =>
    renderedJsonLd()[SCHEMA_KEY.graph]
        .find((node) => node[SCHEMA_KEY.type] === type)

describe('home page JSON-LD', () => {
    it('describes the organization with only facts the site states', () => {
        expect(Object.keys(nodeOfType(SCHEMA_TYPE.organization)!).sort())
            .toEqual([SCHEMA_KEY.id, SCHEMA_KEY.type, 'email', 'logo', 'name', 'url'].sort())
    })

    it('puts the organization on the live domain', () => {
        const organization = nodeOfType(SCHEMA_TYPE.organization)!

        expect(organization.url).toBe('https://pulserehab.app')
        expect(organization.logo).toBe('https://pulserehab.app/icon-512.png')
    })

    it('shares its domain with the Open Graph image base', () => {
        const organization = nodeOfType(SCHEMA_TYPE.organization)!

        expect(new URL(String(getAppMetadata().metadataBase)).origin).toBe(organization.url)
    })

    it('describes the website and links it to the organization', () => {
        const organization = nodeOfType(SCHEMA_TYPE.organization)!
        const webSite = nodeOfType(SCHEMA_TYPE.webSite)!

        expect(webSite.name).toBe(organization.name)
        expect(webSite.publisher).toEqual({ [SCHEMA_KEY.id]: organization[SCHEMA_KEY.id] })
        expect(webSite.description).toBeTruthy()
    })
})
