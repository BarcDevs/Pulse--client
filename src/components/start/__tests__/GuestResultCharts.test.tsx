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

import type { CheckIn } from '@/types/checkIn'

import { GuestNextWeek } from '@/components/start/GuestNextWeek'
import { GuestResultCharts } from '@/components/start/GuestResultCharts'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

const checkIn = (energyLevel: number | null) => ({
    moodScore: 6,
    painLevel: 3,
    energyLevel
}) as CheckIn

describe('guest result', () => {
    it('draws the three scores in one chart with a sample week each', () => {
        render(
            <GuestResultCharts checkIn={checkIn(7)}/>
        )

        expect(screen.getAllByTestId('guest-result-chart')).toHaveLength(1)
        expect(screen.getByTestId('guest-sample-week').querySelectorAll('polyline'))
            .toHaveLength(3)
        expect(screen.getByTestId('guest-result-chart'))
            .toHaveTextContent('start.result.sampleWeek')
    })

    it('leaves energy out of an older check-in without it', () => {
        render(
            <GuestResultCharts checkIn={checkIn(null)}/>
        )

        expect(screen.getByTestId('guest-sample-week').querySelectorAll('polyline'))
            .toHaveLength(2)
    })

    it('says what an account adds, with a labelled sample', () => {
        render(<GuestNextWeek/>)

        const block = screen.getByTestId('guest-next-week')

        expect(block.querySelectorAll('li')).toHaveLength(3)
        expect(block).toHaveTextContent('start.sample.label')
    })
})
