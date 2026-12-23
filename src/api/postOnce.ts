import type { AxiosResponse } from 'axios'

import { api } from './index'

const IDEMPOTENCY_HEADER = 'Idempotency-Key'
const KEY_BYTES = 16
const CONFLICT = 409

// Keys of submissions that have not succeeded yet, by what was submitted
const unconfirmed = new Map<string, string>()

// Not crypto.randomUUID, which is missing on a plain http LAN address
const newKey = (): string =>
    Array.from(
        crypto.getRandomValues(new Uint8Array(KEY_BYTES)),
        (byte) => byte.toString(16).padStart(2, '0')
    ).join('')

// A create that the server runs once: sending the same form again after a
// lost answer reuses the key, and the server returns the first result.
// `identity` is what makes two submissions the same one
export const postOnce = async <T>(
    url: string,
    data: unknown,
    identity: unknown = data
): Promise<AxiosResponse<T>> => {
    const submission = `${url} ${JSON.stringify(identity)}`
    const key = unconfirmed.get(submission) ?? newKey()
    unconfirmed.set(submission, key)

    try {
        const res = await api.post<T>(
            url,
            data,
            { headers: { [IDEMPOTENCY_HEADER]: key } }
        )
        unconfirmed.delete(submission)

        return res
    } catch (error) {
        // The key can no longer return a result, so the next send is new
        if ((error as { response?: { status?: number } }).response?.status === CONFLICT)
            unconfirmed.delete(submission)

        throw error
    }
}
