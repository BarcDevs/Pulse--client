import { act } from '@testing-library/react'

// Above input-otp's longest uncleared timer (50 ms)
export const OTP_TIMER_FLUSH_MS = 60

export const flushOtpTimers = () =>
    act(() => new Promise<void>((resolve) => setTimeout(resolve, OTP_TIMER_FLUSH_MS)))
