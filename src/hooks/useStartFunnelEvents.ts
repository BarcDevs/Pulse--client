import { useState } from 'react'

import { useRecordReferralEvent } from '@/hooks/useRecordReferralEvent'

// The anonymous steps of the `/start` check-in form, each sent once per visit:
// the form was shown, a slider was first moved, submit was pressed, submit failed
export const useStartFunnelEvents = () => {
    const [hasMovedSlider, setHasMovedSlider] = useState(false)
    const [hasSubmitted, setHasSubmitted] = useState(false)
    const [hasSubmitFailed, setHasSubmitFailed] = useState(false)

    useRecordReferralEvent('formShown')
    useRecordReferralEvent('sliderMoved', hasMovedSlider)
    useRecordReferralEvent('submitted', hasSubmitted)
    useRecordReferralEvent('submitFailed', hasSubmitFailed)

    return {
        markSliderMoved: () => setHasMovedSlider(true),
        markSubmitted: () => setHasSubmitted(true),
        markSubmitFailed: () => setHasSubmitFailed(true)
    }
}
