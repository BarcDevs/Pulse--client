import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    render,
    screen
} from '@testing-library/react'

import { GuestCheckInContent } from '@/components/start/GuestCheckInContent'

import {
    SAMPLE_BLOCK_PAIN,
    SAMPLE_BLOCK_WALK_DAYS
} from '@/constants/guestChart'

vi.mock('next-intl', () => ({
    useLocale: () => 'en-US',
    useTranslations: () => (key: string) => key
}))

vi.mock('@/components/start/GuestCheckInForm', () => ({
    GuestCheckInForm: () => <form data-testid={'check-in-form'}/>
}))

describe('GuestSampleBlock on /start', () => {
    it('is labelled a sample and sits above the check-in form, with no button', () => {
        render(<GuestCheckInContent onLimitReachedAction={vi.fn()}/>)

        const block = screen.getByTestId('guest-sample-block')

        expect(block).toHaveTextContent('start.sample.label')
        expect(block).toHaveTextContent('start.sample.insight')
        expect(block.querySelectorAll('button, a')).toHaveLength(0)
        expect(block.compareDocumentPosition(screen.getByTestId('check-in-form')))
            .toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })

    it('charts mood, pain and energy, each named, over labelled days', () => {
        render(<GuestCheckInContent onLimitReachedAction={vi.fn()}/>)

        const block = screen.getByTestId('guest-sample-block')

        expect(block.querySelectorAll('polyline')).toHaveLength(3)
        expect(block).toHaveTextContent('checkIn.mood.label')
        expect(block).toHaveTextContent('checkIn.pain.label')
        expect(block).toHaveTextContent('checkIn.energy.label')
        expect(screen.getByTestId('guest-sample-days').children)
            .toHaveLength(SAMPLE_BLOCK_PAIN.length)
    })

    it('draws a demo week that agrees with the insight: 2 less pain on each walk day', () => {
        SAMPLE_BLOCK_WALK_DAYS.forEach(day =>
            expect(SAMPLE_BLOCK_PAIN[day - 1] - SAMPLE_BLOCK_PAIN[day]).toBe(2))
    })
})
