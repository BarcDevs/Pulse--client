import { useEffect } from 'react'

import { captureReferral } from '@/lib/referralCapture'

export const useRecordReferral = () => {
    useEffect(() => {
        void captureReferral()
    }, [])
}
