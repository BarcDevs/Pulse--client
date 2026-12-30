import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { act } from '@testing-library/react'

import { useContinueChatConversation } from '@/hooks/mutations/useContinueChatConversation'
import { useCreatePostMutation } from '@/hooks/mutations/useCreatePostMutation'
import { useDeactivateAccount } from '@/hooks/mutations/useDeactivateAccount'
import { useDeleteChatConversation } from '@/hooks/mutations/useDeleteChatConversation'
import { useRenameChatConversation } from '@/hooks/mutations/useRenameChatConversation'
import { useSaveSettings } from '@/hooks/mutations/useSaveSettings'
import { useSendSupportMessage } from '@/hooks/mutations/useSendSupportMessage'
import { useUpdateUser } from '@/hooks/mutations/useUpdateUser'

import {
    authQueryKeys,
    chatQueryKeys,
    forumQueryKeys
} from '@/constants/queryKeys'
import { ROUTES } from '@/constants/routes'

import {
    invalidatedKeys,
    renderQueryHook
} from '@/__tests__/helpers/queryHarness'

const api = vi.hoisted(() => ({
    continueChatConversation: vi.fn(),
    deleteChatConversation: vi.fn(),
    renameChatConversation: vi.fn(),
    createPost: vi.fn(),
    logout: vi.fn(),
    deleteUser: vi.fn(),
    updateUser: vi.fn(),
    updateProfile: vi.fn(),
    sendSupportMessage: vi.fn()
}))
const push = vi.fn()
const rememberAnonymity = vi.fn()
const invalidateProfile = vi.fn()
const clearAllDrafts = vi.fn()

vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))
vi.mock('@/api/chat', () => ({
    continueChatConversation: api.continueChatConversation,
    deleteChatConversation: api.deleteChatConversation,
    renameChatConversation: api.renameChatConversation
}))
vi.mock('@/api/forum', () => ({ createPost: api.createPost }))
vi.mock('@/api/auth', () => ({ logout: api.logout }))
vi.mock('@/api/users', () => ({
    deleteUser: api.deleteUser,
    updateUser: api.updateUser
}))
vi.mock('@/api/profile', () => ({ updateProfile: api.updateProfile }))
vi.mock('@/api/support', () => ({ sendSupportMessage: api.sendSupportMessage }))
vi.mock('@/hooks/profile/useRememberAnonymity', () => ({
    useRememberAnonymity: () => rememberAnonymity
}))
vi.mock('@/hooks/profile/useProfileQuery', () => ({
    useInvalidateProfileQuery: () => invalidateProfile
}))
vi.mock('@/utils/draftStorage', () => ({
    clearAllDrafts: () => clearAllDrafts()
}))

describe('chat conversation mutations', () => {
    it('continues a conversation in the given locale and refreshes the list', async () => {
        const { result, invalidate } = renderQueryHook(useContinueChatConversation)

        await act(() => result.current.mutateAsync({ id: 'c1', locale: 'he-IL' as never }))

        expect(api.continueChatConversation).toHaveBeenCalledWith('c1', 'he-IL')
        expect(invalidatedKeys(invalidate)).toContainEqual(chatQueryKeys.conversations)
    })

    it('renames a conversation and refreshes the list', async () => {
        const { result, invalidate } = renderQueryHook(useRenameChatConversation)

        await act(() => result.current.mutateAsync({ id: 'c1', title: 'Knee' }))

        expect(api.renameChatConversation).toHaveBeenCalledWith('c1', 'Knee')
        expect(invalidatedKeys(invalidate)).toContainEqual(chatQueryKeys.conversations)
    })

    it('deletes a conversation and refreshes the list', async () => {
        const { result, invalidate } = renderQueryHook(useDeleteChatConversation)

        await act(() => result.current.mutateAsync('c1'))

        expect(api.deleteChatConversation.mock.calls[0][0]).toBe('c1')
        expect(invalidatedKeys(invalidate)).toContainEqual(chatQueryKeys.conversations)
    })

    it('keeps the list as is when the delete fails', async () => {
        api.deleteChatConversation.mockRejectedValueOnce(new Error('boom'))
        const { result, invalidate } = renderQueryHook(useDeleteChatConversation)

        await act(() => result.current.mutateAsync('c1').catch(() => {}))

        expect(invalidate).not.toHaveBeenCalled()
    })
})

describe('useCreatePostMutation', () => {
    const post = {
        title: 'Title',
        category: 'general',
        body: 'Body',
        isAnonymous: true
    }

    it('sends the post with no tags as an empty list', async () => {
        const { result } = renderQueryHook(useCreatePostMutation)

        await act(() => result.current.mutateAsync(post))

        expect(api.createPost).toHaveBeenCalledWith({ ...post, tags: [] })
    })

    it('remembers the anonymity choice and refreshes posts and tags', async () => {
        const { result, invalidate } = renderQueryHook(useCreatePostMutation)

        await act(() => result.current.mutateAsync({ ...post, tags: ['knee'] }))

        expect(rememberAnonymity).toHaveBeenCalledWith(true)
        expect(invalidatedKeys(invalidate)).toEqual([
            forumQueryKeys.posts,
            forumQueryKeys.tags
        ])
    })
})

describe('useDeactivateAccount', () => {
    it('deletes, clears drafts, logs out, then drops the cache and goes to login', async () => {
        const { result, client } = renderQueryHook(useDeactivateAccount)
        client.setQueryData(['private'], 'data')

        await act(() => result.current.mutateAsync(123456))

        expect(api.deleteUser).toHaveBeenCalledWith(123456)
        expect(api.deleteUser.mock.invocationCallOrder[0])
            .toBeLessThan(clearAllDrafts.mock.invocationCallOrder[0])
        expect(clearAllDrafts.mock.invocationCallOrder[0])
            .toBeLessThan(api.logout.mock.invocationCallOrder[0])
        expect(client.getQueryData(['private'])).toBeUndefined()
        expect(push).toHaveBeenCalledWith(ROUTES.LOGIN)
    })

    it('keeps drafts and the session when the code is rejected', async () => {
        api.deleteUser.mockRejectedValueOnce(new Error('wrong code'))
        const { result } = renderQueryHook(useDeactivateAccount)

        await act(() => result.current.mutateAsync(1).catch(() => {}))

        expect(clearAllDrafts).not.toHaveBeenCalled()
        expect(api.logout).not.toHaveBeenCalled()
        expect(push).not.toHaveBeenCalled()
    })
})

describe('account mutations', () => {
    it('saves settings and refreshes the profile', async () => {
        const { result } = renderQueryHook(useSaveSettings)

        await act(() => result.current.mutateAsync({ timezone: 'Asia/Jerusalem' } as never))

        expect(api.updateProfile).toHaveBeenCalledWith({ timezone: 'Asia/Jerusalem' })
        expect(invalidateProfile).toHaveBeenCalled()
    })

    it('updates the user and refreshes the current user', async () => {
        const { result, invalidate } = renderQueryHook(useUpdateUser)

        await act(() => result.current.mutateAsync({ firstName: 'Dana' } as never))

        expect(api.updateUser.mock.calls[0][0]).toEqual({ firstName: 'Dana' })
        expect(invalidatedKeys(invalidate)).toContainEqual(authQueryKeys.getMe)
    })

    it('sends a support message', async () => {
        const { result } = renderQueryHook(useSendSupportMessage)

        await act(() => result.current.mutateAsync({ message: 'help' } as never))

        expect(api.sendSupportMessage.mock.calls[0][0]).toEqual({ message: 'help' })
    })
})
