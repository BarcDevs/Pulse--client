import { useMemo } from 'react'

import type { Post } from '@/types/community'

/** A published post stays pending after the refetch returns it, so drop it here */
export const useUnlistedPosts = (
    pendingPosts: Post[] | undefined,
    listedPosts: Post[]
) => useMemo(
    () => pendingPosts?.filter((pending) =>
        !listedPosts.some((post) => post.id === pending.id)),
    [pendingPosts, listedPosts]
)
