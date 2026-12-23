import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

vi.mock(
    '@/api/index',
    () => ({ api: { post: vi.fn() } })
)

import { api } from '@/api/index'
import { postOnce } from '@/api/postOnce'

const URL = '/forum/posts'

const sentKey = (call: number): string =>
    vi.mocked(api.post).mock.calls[call][2]!.headers!['Idempotency-Key'] as string

const fail = () =>
    vi.mocked(api.post).mockRejectedValueOnce(new Error('timeout'))

const succeed = () =>
    vi.mocked(api.post).mockResolvedValueOnce({ data: {} })

describe('postOnce', () => {
    beforeEach(() => vi.mocked(api.post).mockReset())

    it('sends the same key when the same content is sent again', async () => {
        fail()
        succeed()

        await expect(postOnce(URL, { title: 'retry' })).rejects.toThrow('timeout')
        await postOnce(URL, { title: 'retry' })

        expect(sentKey(1)).toBe(sentKey(0))
        expect(sentKey(0)).toMatch(/^[A-Za-z0-9_-]{1,64}$/)
    })

    it('takes a new key when the content changed', async () => {
        fail()
        succeed()

        await expect(postOnce(URL, { title: 'before' })).rejects.toThrow()
        await postOnce(URL, { title: 'after' })

        expect(sentKey(1)).not.toBe(sentKey(0))
    })

    it('takes a new key after a success', async () => {
        succeed()
        succeed()

        await postOnce(URL, { title: 'twice' })
        await postOnce(URL, { title: 'twice' })

        expect(sentKey(1)).not.toBe(sentKey(0))
    })

    it('recognizes a form by the given fields, not by volatile ones', async () => {
        fail()
        succeed()

        await expect(postOnce(
            URL,
            { body: 'hi', createdAt: 1 },
            { body: 'hi' }
        )).rejects.toThrow()
        await postOnce(
            URL,
            { body: 'hi', createdAt: 2 },
            { body: 'hi' }
        )

        expect(sentKey(1)).toBe(sentKey(0))
    })

    it('drops the key when the server refuses it as used', async () => {
        vi.mocked(api.post).mockRejectedValueOnce({ response: { status: 409 } })
        succeed()

        await expect(postOnce(URL, { title: 'gone' })).rejects.toBeDefined()
        await postOnce(URL, { title: 'gone' })

        expect(sentKey(1)).not.toBe(sentKey(0))
    })
})
