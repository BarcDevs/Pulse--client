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
    SettingsProvider,
    useSettings
} from '@/context/SettingsContext'

const state = vi.hoisted(() => ({
    profile: undefined as Record<string, unknown> | undefined
}))
const save = vi.fn()

vi.mock('@/hooks/profile/useProfileQuery', () => ({
    useProfileQuery: () => ({ data: state.profile, isLoading: !state.profile })
}))
vi.mock('@/hooks/mutations/useSaveSettings', () => ({
    useSaveSettings: () => ({ mutate: save, isPending: false })
}))

const render = () => renderHook(useSettings, { wrapper: SettingsProvider })

beforeEach(() => {
    state.profile = { bio: 'old', timezone: 'UTC' }
})

describe('SettingsProvider', () => {
    it('shows pending edits over the saved profile', () => {
        const { result } = render()

        act(() => result.current.onSettingChange('bio', 'new'))

        expect(result.current.settings).toEqual({ bio: 'new', timezone: 'UTC' })
        expect(result.current.hasChanges).toBe(true)
    })

    it('drops pending edits on discard', () => {
        const { result } = render()
        act(() => result.current.onSettingChange('bio', 'new'))

        act(() => result.current.onDiscard())

        expect(result.current.settings).toEqual(state.profile)
        expect(result.current.hasChanges).toBe(false)
    })

    it('saves only what differs and clears the edits once saved', () => {
        const { result } = render()
        act(() => result.current.onSettingChange('bio', 'new'))
        act(() => result.current.onSettingChange('timezone', 'UTC'))

        act(() => result.current.onSave())

        expect(save).toHaveBeenCalledWith({ bio: 'new' }, expect.anything())
        act(() => save.mock.calls[0][1].onSuccess())
        expect(result.current.hasChanges).toBe(false)
    })

    it('does not call the server when nothing differs', () => {
        const { result } = render()
        act(() => result.current.onSettingChange('bio', 'old'))

        act(() => result.current.onSave())

        expect(save).not.toHaveBeenCalled()
    })

    it('keeps the edits while the profile has not loaded', () => {
        state.profile = undefined
        const { result } = render()
        act(() => result.current.onSettingChange('bio', 'new'))

        act(() => result.current.onSave())

        expect(save).not.toHaveBeenCalled()
        expect(result.current.settings).toEqual({ bio: 'new' })
    })

    it('fails without its provider', () => {
        vi.spyOn(console, 'error').mockImplementation(() => {})

        expect(() => renderHook(useSettings)).toThrow('useSettings must be used within SettingsProvider')
    })
})
