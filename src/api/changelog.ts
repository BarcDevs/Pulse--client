import type { ChangelogEntry } from '@/types/changelog'
import type { Response } from '@/types/responses'

import config from '@/config'

import { api } from '@/api/index'
import { ENDPOINTS } from '@/api/routes'

export const fetchUnseenChangelog = async (): Promise<ChangelogEntry[]> => {
    const res = await api.get<Response<ChangelogEntry[]>>(
        ENDPOINTS.changelog.unseen,
        { params: { clientVersion: config.appVersion } }
    )

    return res.data.data
}

export const markChangelogSeen = async (
    version: string
): Promise<void> => {
    await api.post(
        ENDPOINTS.changelog.seen,
        { version }
    )
}
