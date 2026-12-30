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

import { StartPageFunnelCard } from '@/components/admin/funnel/StartPageFunnelCard'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

describe('StartPageFunnelCard', () => {
    it('shows the count next to each step', () => {
        render(
            <StartPageFunnelCard
                counts={{
                    formShown: 12,
                    sliderMoved: 5,
                    submitted: 3,
                    submitFailed: 1
                }}
            />
        )

        const card = screen.getByTestId('start-page-funnel')

        expect(card).toHaveTextContent('admin.funnel.startPage.formShown12')
        expect(card).toHaveTextContent('admin.funnel.startPage.sliderMoved5')
        expect(card).toHaveTextContent('admin.funnel.startPage.submitted3')
        expect(card).toHaveTextContent('admin.funnel.startPage.submitFailed1')
    })
})
