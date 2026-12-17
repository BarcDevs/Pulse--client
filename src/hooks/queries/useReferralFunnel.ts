import type { FunnelSource } from '@/types/referralFunnel'

import { useQueryWithNetworkError }
    from '@/hooks/useQueryWithNetworkError'

import { referralQueryKeys } from '@/constants/queryKeys'
import { minuteInMs } from '@/constants/time'

import { fetchReferralFunnel } from '@/api/referral'

export const useReferralFunnel = (enabled: boolean) =>
    useQueryWithNetworkError<FunnelSource[]>({
        queryKey: referralQueryKeys.funnel,
        queryFn: fetchReferralFunnel,
        enabled,
        staleTime: minuteInMs,
        retry: false
    })
