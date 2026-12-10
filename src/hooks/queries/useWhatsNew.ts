'use client'

import {
    useQuery,
    useQueryClient
} from '@tanstack/react-query'

import type { ChangelogEntry } from '@/types/changelog'

import { changelogQueryKeys } from '@/constants/queryKeys'

import { useAuth } from '@/context/AuthContext'

import {
    fetchUnseenChangelog,
    markChangelogSeen
} from '@/api/changelog'

// Unseen what's new entries, fetched once per session after the terms gate.
// Closing marks the newest shown entry as seen; a failed save only means the
// popup shows again next visit, so it is not reported
export const useWhatsNew = () => {
    const { user } = useAuth()
    const queryClient = useQueryClient()

    const { data: entries = [] } = useQuery({
        queryKey: changelogQueryKeys.unseen,
        queryFn: fetchUnseenChangelog,
        enabled: Boolean(user) && !user?.needsTermsAcceptance,
        staleTime: Infinity,
        retry: false
    })

    const dismiss = () => {
        const [newest] = entries

        if (!newest)
            return

        queryClient.setQueryData<ChangelogEntry[]>(changelogQueryKeys.unseen, [])
        markChangelogSeen(newest.version).catch(() => undefined)
    }

    return {
        entries,
        isOpen: entries.length > 0,
        dismiss
    }
}
