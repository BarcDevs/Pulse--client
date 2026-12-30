import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'

import type { Post } from '@/types/community'

import { PostItem } from '../PostItem'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('@/hooks/ui/useDateLocale', () => ({
    useDateLocale: () => undefined
}))

vi.mock('../PostActions', () => ({
    PostActions: () => null
}))

const post = {
    id: 'p1',
    title: 'title',
    body: 'body',
    category: 'general',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: null,
    author: {
        id: '',
        image: null,
        user: {
            id: '',
            username: 'anonymous',
            firstName: 'Anonymous',
            lastName: ''
        }
    }
} as unknown as Post

describe('PostItem', () => {
    it('names an anonymous author with the localized label', () => {
        render(<PostItem post={post}/>)
        expect(screen.getByText('community.posts.anonymousUser')).toBeInTheDocument()
        expect(screen.queryByText('anonymous')).not.toBeInTheDocument()
    })
})
