import { useLocale } from 'next-intl'

import { getDayStart } from '@/lib/scoreChart'

import {
    SAMPLE_BLOCK_FIRST_DAY,
    SAMPLE_BLOCK_PAIN
} from '@/constants/guestChart'

const DAY_MS = 24 * 60 * 60 * 1000

// The weekday under each point of the demo week
export const GuestSampleDays = () => {
    const format = new Intl.DateTimeFormat(useLocale(), {
        weekday: 'narrow',
        timeZone: 'UTC'
    })

    return (
        <div
            className={'relative ms-8.5 me-2 h-4 text-[11px] text-muted-foreground'}
            data-testid={'guest-sample-days'}
        >
            {SAMPLE_BLOCK_PAIN.map((_, day) => (
                <span
                    key={day}
                    className={'absolute top-0.5 -translate-x-1/2 leading-none rtl:translate-x-1/2'}
                    style={{
                        insetInlineStart: `${getDayStart(day, SAMPLE_BLOCK_PAIN.length)}%`
                    }}
                >
                    {format.format(SAMPLE_BLOCK_FIRST_DAY + day * DAY_MS)}
                </span>
            ))}
        </div>
    )
}
