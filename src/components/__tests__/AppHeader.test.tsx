import { describe, expect, it, vi } from 'vitest'

import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'

import type { Post } from '@/types/community'

import { AppHeader } from '@/components/AppHeader'

import { fetchPost } from '@/api/forum'
import { accessibilityLocales } from '@/locales/accessibilityLocales'

vi.mock('next/navigation', () => ({
    usePathname: () => '/community/post/post-1'
}))
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))
vi.mock('@/api/forum', () => ({ fetchPost: vi.fn() }))
vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: null, setNetworkError: vi.fn() })
}))
vi.mock('@/context/MobileNavContext', () => ({
    useMobileNav: () => ({ setDrawerOpen: vi.fn() })
}))
vi.mock('@/components/layout/header/UserMenu', () => ({
    UserMenu: () => null
}))
vi.mock('@/components/shared/LanguageSwitcher', () => ({
    LanguageSwitcher: () => null
}))

const post = { id: 'post-1', title: 'Knee pain tips' } as Post

describe('AppHeader', () => {
    it('shows the post title once the post loads', async () => {
        vi.mocked(fetchPost).mockResolvedValue(post)
        render(
            <QueryClientProvider client={new QueryClient()}>
                <AppHeader/>
            </QueryClientProvider>
        )
        expect(screen.queryByText(post.title)).not.toBeInTheDocument()

        expect(await screen.findByText(post.title)).toBeInTheDocument()
    })

    // Page cards use z-10, so an equal header is painted under them when scrolling
    it('stacks above page content', () => {
        render(
            <QueryClientProvider client={new QueryClient()}>
                <AppHeader/>
            </QueryClientProvider>
        )

        expect(screen.getByRole('banner')).toHaveClass('z-30')
    })

    it('holds the accessibility button', () => {
        render(
            <QueryClientProvider client={new QueryClient()}>
                <AppHeader/>
            </QueryClientProvider>
        )

        expect(screen.getByRole('button', { name: accessibilityLocales.menu.open }))
            .toHaveClass('size-11')
    })
})
