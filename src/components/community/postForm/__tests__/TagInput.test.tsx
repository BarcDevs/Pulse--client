import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    fireEvent,
    render,
    screen
} from '@testing-library/react'

import { TagInput } from '@/components/community/postForm/TagInput'

vi.mock('next-intl', () => ({
    useLocale: () => 'en-US',
    useTranslations: () => (key: string) => key
}))

vi.mock('@/hooks/queries/useForumTags', () => ({
    useForumTags: () => ({
        data: [
            {
                id: '1',
                slug: 'walking',
                label: {
                    en: 'Walking',
                    he: 'הליכה'
                }
            },
            {
                id: '2',
                slug: 'walker',
                label: {
                    en: 'Walker',
                    he: 'הליכון'
                }
            },
            {
                id: '3',
                slug: 'surgery',
                label: {
                    en: 'Surgery',
                    he: 'ניתוח'
                }
            }
        ]
    })
}))

const pressEnter = (typed: string) => {
    const onChange = vi.fn()
    render(<TagInput value={[]} onChangeAction={onChange}/>)
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: typed } })
    fireEvent.keyDown(input, { key: 'Enter' })

    return onChange
}

describe('TagInput Enter', () => {
    it('adds the tag typed in full', () => {
        expect(pressEnter('walking')).toHaveBeenCalledWith(['walking'])
    })

    it('adds a tag that is not on the list', () => {
        expect(pressEnter('Tennis Elbow')).toHaveBeenCalledWith(['Tennis Elbow'])
    })

    it('adds what was typed, not a suggestion it is part of', () => {
        expect(pressEnter('surg')).toHaveBeenCalledWith(['surg'])
    })
})
