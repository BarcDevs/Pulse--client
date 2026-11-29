import { api } from '@/api/index'
import { ENDPOINTS } from '@/api/routes'

export const recordReferral = async (
    source: string
): Promise<void> => {
    await api.post(
        ENDPOINTS.referral.base,
        { source }
    )
}
