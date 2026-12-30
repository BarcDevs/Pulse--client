import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    fireEvent,
    render,
    screen,
    waitFor
} from '@testing-library/react'

import { GuestCheckInForm } from '@/components/start/GuestCheckInForm'
import { GuestSlider } from '@/components/start/GuestSlider'

import { DEFAULT_ACTIVITIES } from '@/config/defaultActivities'

import { checkInLocales } from '@/locales/checkInLocales'

const handleCheckInSubmit = vi.fn()
const onChange = vi.fn()

vi.mock('@/api/referral', () => ({
    recordReferralEvent: () => Promise.resolve()
}))

vi.mock('@/handlers/actions/checkIn', () => ({
    handleCheckInSubmit: (data: unknown) => handleCheckInSubmit(data)
}))

vi.mock('next-intl', () => ({
    useTranslations: () => Object.assign(
        (key: string) => key,
        { rich: (key: string) => key, raw: () => ({}) }
    )
}))

vi.mock('@tanstack/react-query', () => ({
    useQueryClient: () => ({ invalidateQueries: vi.fn() })
}))

vi.mock('@/components/auth/LegalNotice', () => ({
    LegalNotice: () => null
}))

vi.mock('@/components/start/GuestLoginPrompt', () => ({
    GuestLoginPrompt: () => null
}))

const getSliders = () => screen.getAllByRole('slider')
const move = (index: number) => fireEvent.keyDown(getSliders()[index], { key: 'ArrowRight' })
const getButton = () => screen.getByTestId('guest-check-in-submit')

describe('Guest check-in starts with nothing chosen', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.stubGlobal('ResizeObserver', class {
            observe() {}
            unobserve() {}
            disconnect() {}
        })
        // jsdom has no pointer capture, which the slider asks for on release
        HTMLElement.prototype.hasPointerCapture = () => false
        handleCheckInSubmit.mockResolvedValue(undefined)
    })

    it('shows no score and keeps submit off until mood and pain are chosen', () => {
        render(<GuestCheckInForm onLimitReachedAction={vi.fn()}/>)

        screen.getAllByRole('status').forEach(output => expect(output).toHaveTextContent('?/10'))
        expect(getButton()).toBeDisabled()

        move(0)
        expect(getButton()).toBeDisabled()

        move(1)
        expect(getButton()).toBeEnabled()
    })

    it('does not send a score the guest never chose', async () => {
        render(<GuestCheckInForm onLimitReachedAction={vi.fn()}/>)

        move(0)
        move(1)
        fireEvent.click(getButton())

        await waitFor(() => expect(handleCheckInSubmit).toHaveBeenCalled())
        expect(handleCheckInSubmit.mock.calls[0][0].energyLevel).toBeUndefined()
    })

    it('takes a tap on value 1 as a choice', async () => {
        // jsdom has no layout: give the track a width so a tap maps to a value
        vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
            .mockReturnValue({ left: 0, width: 90 } as DOMRect)
        HTMLElement.prototype.setPointerCapture = () => {}
        render(<GuestCheckInForm onLimitReachedAction={vi.fn()}/>)

        const track = getSliders()[0].closest('[data-slot="slider"]')!
        fireEvent(track, new MouseEvent('pointerdown', { bubbles: true, clientX: 0 }))
        fireEvent.pointerUp(track)
        move(1)
        fireEvent.click(getButton())

        await waitFor(() => expect(handleCheckInSubmit).toHaveBeenCalled())
        expect(handleCheckInSubmit.mock.calls[0][0].moodScore).toBe(1)
    })

    it('takes a tap on the resting thumb as a choice', () => {
        render((
            <GuestSlider
                label={'mood'}
                minLabel={'low'}
                maxLabel={'high'}
                value={null}
                color={'red'}
                disabled={false}
                onChange={onChange}
            />
        ))

        fireEvent.pointerUp(getSliders()[0])

        expect(onChange).toHaveBeenCalledWith(5)
    })

    it('folds energy, note and activities away, and sends what was picked there', async () => {
        render(<GuestCheckInForm onLimitReachedAction={vi.fn()}/>)

        const toggle = screen.getByRole('button', { name: checkInLocales.moreDetails })
        expect(getSliders()).toHaveLength(2)
        expect(toggle).toHaveAttribute('aria-expanded', 'false')

        fireEvent.click(toggle)
        expect(getSliders()).toHaveLength(3)
        fireEvent.click(screen.getByRole('button', { name: DEFAULT_ACTIVITIES[0] }))
        move(0)
        move(1)
        fireEvent.click(screen.getByTestId('guest-check-in-submit'))

        await waitFor(() => expect(handleCheckInSubmit).toHaveBeenCalled())
        expect(vi.mocked(handleCheckInSubmit).mock.calls[0][0].activities)
            .toEqual([DEFAULT_ACTIVITIES[0]])
    })
})
