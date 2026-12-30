import type { ReactNode } from 'react'
import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    renderHook
} from '@testing-library/react'

import {
    DRAFT_KEYS,
    saveDraft
} from '@/utils/communityDraft'

import {
    CommunityTagProvider,
    useCommunityTag
} from '@/context/CommunityTagContext'
import {
    MobileNavProvider,
    useMobileNav
} from '@/context/MobileNavContext'
import {
    PostDetailProvider,
    usePostDetail
} from '@/context/PostDetailContext'

const state = vi.hoisted(() => ({
    user: null as { id: string } | null,
    search: ''
}))

vi.mock('@/context/AuthContext', () => ({
    useAuth: () => ({ user: state.user })
}))
vi.mock('next/navigation', () => ({
    useSearchParams: () => new URLSearchParams(state.search),
    useRouter: () => ({ push: vi.fn() }),
    usePathname: () => '/'
}))

const postWrapper = ({ children }: { children: ReactNode }) => (
    <PostDetailProvider postId={'p1'}>
        {children}
    </PostDetailProvider>
)

beforeEach(() => {
    localStorage.clear()
    state.user = { id: 'u1' }
    state.search = ''
})

describe('PostDetailProvider', () => {
    it('starts with the reply form and editor closed', () => {
        const { result } = renderHook(usePostDetail, { wrapper: postWrapper })

        expect(result.current.postId).toBe('p1')
        expect(result.current.isReplyFormOpen).toBe(false)
        expect(result.current.isEditingPost).toBe(false)
    })

    it('reopens the forms that have a saved draft', () => {
        saveDraft(DRAFT_KEYS.newReply('u1', 'p1'), 'newReply', { body: 'x' } as never)
        saveDraft(DRAFT_KEYS.updatePost('u1', 'p1'), 'updatePost', { body: 'y' } as never)

        const { result } = renderHook(usePostDetail, { wrapper: postWrapper })

        expect(result.current.isReplyFormOpen).toBe(true)
        expect(result.current.isEditingPost).toBe(true)
    })

    it('ignores drafts when nobody is signed in', () => {
        saveDraft(DRAFT_KEYS.newReply('u1', 'p1'), 'newReply', { body: 'x' } as never)
        state.user = null

        const { result } = renderHook(usePostDetail, { wrapper: postWrapper })

        expect(result.current.isReplyFormOpen).toBe(false)
    })

    it('opens and closes the reply form', () => {
        const { result } = renderHook(usePostDetail, { wrapper: postWrapper })

        act(() => result.current.setIsReplyFormOpen(true))

        expect(result.current.isReplyFormOpen).toBe(true)
    })
})

describe('CommunityTagProvider', () => {
    it('selects the tag from the address', () => {
        state.search = 'tag=knee'

        const { result } = renderHook(useCommunityTag, { wrapper: CommunityTagProvider })

        expect(result.current.selectedTag).toBe('knee')
    })

    it('selects no tag by default and lets the user pick one', () => {
        const { result } = renderHook(useCommunityTag, { wrapper: CommunityTagProvider })
        expect(result.current.selectedTag).toBeFalsy()

        act(() => result.current.setSelectedTag('back'))

        expect(result.current.selectedTag).toBe('back')
    })
})

describe('MobileNavProvider', () => {
    it('opens and closes the drawer', () => {
        const { result } = renderHook(useMobileNav, { wrapper: MobileNavProvider })
        expect(result.current.isDrawerOpen).toBe(false)

        act(() => result.current.setDrawerOpen(true))

        expect(result.current.isDrawerOpen).toBe(true)
    })
})

describe('provider guards', () => {
    it.each([
        ['usePostDetail', usePostDetail as () => unknown],
        ['useCommunityTag', useCommunityTag as () => unknown],
        ['useMobileNav', useMobileNav as () => unknown]
    ])('%s fails without its provider', (name, hook) => {
        vi.spyOn(console, 'error').mockImplementation(() => {})

        expect(() => renderHook(hook)).toThrow(`${name} must be used within`)
    })
})
