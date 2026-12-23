import { ENDPOINTS } from '@/api/routes'
import type { SupportSchema } from '@/validations/forms/supportSchema'

import { postOnce } from './postOnce'

export const sendSupportMessage = async (
    data: SupportSchema
): Promise<void> => {
    await postOnce(
        ENDPOINTS.support.contact,
        data
    )
}
