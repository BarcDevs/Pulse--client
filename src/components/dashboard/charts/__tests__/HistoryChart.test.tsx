import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render } from '@testing-library/react'

import { DashboardHistoryChart } from '../HistoryChart'

const chartProps = vi.hoisted(() => vi.fn())

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

vi.mock('@/components/shared/charts/TrendChart', () => ({
    TrendChart: (props: unknown) => {
        chartProps(props)
        return null
    }
}))

vi.mock('@/hooks/queries/useCheckInChartData', () => ({
    useCheckInChartData: () => ({
        chartData: [],
        isLoading: false,
        isError: false,
        previousPoint: null
    })
}))

describe('DashboardHistoryChart', () => {
    it('draws energy next to mood and pain', () => {
        render(<DashboardHistoryChart/>)

        const { series } = chartProps.mock.lastCall![0] as { series: { dataKey: string }[] }

        expect(series.map((s) => s.dataKey)).toEqual(['mood', 'pain', 'energy'])
    })
})
