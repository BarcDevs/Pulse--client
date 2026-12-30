import type { StartFunnelCounts } from '@/types/referralFunnel'

import { useQueryWithNetworkError }
    from '@/hooks/useQueryWithNetworkError'

import { referralQueryKeys } from '@/constants/queryKeys'
import { minuteInMs } from '@/constants/time'

import { fetchStartFunnel } from '@/api/referral'

export const useStartFunnel = (enabled: boolean) =>
    useQueryWithNetworkError<StartFunnelCounts>({
        queryKey: referralQueryKeys.startFunnel,
        queryFn: fetchStartFunnel,
        enabled,
        staleTime: minuteInMs,
        retry: false
    })
