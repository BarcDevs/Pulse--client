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

import type { CheckIn } from '@/types/checkIn'

import { CheckInForm } from '@/components/checkIn/forms/CheckInForm'

import { toDateStrInTimezone } from '@/lib/time'

import { checkInLocales } from '@/locales/checkInLocales'

const submitCheckIn = vi.hoisted(() => vi.fn())

vi.mock('next-intl', () => ({
    useTranslations: () => Object.assign(
        (key: string) => key,
        { raw: () => ({}) }
    )
}))

vi.mock('@/context/CheckInContext', () => ({
    useCheckIn: () => ({ submitCheckIn })
}))

vi.mock('@/hooks/queries/useProfile', () => ({
    useProfile: () => ({ profile: { timezone: 'UTC' } })
}))

const todayCheckIn: CheckIn = {
    id: 'check-in-1',
    userId: 'user-1',
    checkInDate: toDateStrInTimezone(new Date(), 'UTC'),
    moodScore: 7,
    painLevel: 3,
    energyLevel: 6,
    activities: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
}

const [MOOD, PAIN, ENERGY] = [0, 1, 2]
// Energy sits in the folded panel, whose content jsdom counts as hidden
const getSlider = (index: number) => screen.getAllByRole('slider', { hidden: true })[index]
const move = (index: number) => fireEvent.keyDown(getSlider(index), { key: 'ArrowRight' })
const getButton = () => screen.getByTestId('check-in-submit')
const getToggle = () => screen.getByRole('button', { name: checkInLocales.moreDetails })

// Presses the far start of the track, which is the score 1
const tapOne = (index: number) => {
    const root = getSlider(index).closest('[data-slot="slider"]') as HTMLElement
    root.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect
    // jsdom has no PointerEvent, so a mouse event carries the position
    fireEvent(root, new MouseEvent('pointerdown', { bubbles: true, clientX: 0 }))
    fireEvent(root, new MouseEvent('pointerup', { bubbles: true, clientX: 0 }))
}

const submit = async () => {
    fireEvent.click(getButton())
    await waitFor(() => expect(submitCheckIn).toHaveBeenCalled())
    return submitCheckIn.mock.calls[0][0]
}

describe('short daily check-in', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.stubGlobal('ResizeObserver', class {
            observe() {}
            unobserve() {}
            disconnect() {}
        })
        // jsdom has no pointer capture, which the slider uses on press
        HTMLElement.prototype.setPointerCapture = () => {}
        HTMLElement.prototype.releasePointerCapture = () => {}
        HTMLElement.prototype.hasPointerCapture = () => true
    })

    it('keeps save off until mood and pain are both chosen', () => {
        render(<CheckInForm/>)

        expect(getButton()).toBeDisabled()
        move(MOOD)
        expect(getButton()).toBeDisabled()
        move(PAIN)
        expect(getButton()).toBeEnabled()
    })

    it('takes a tap on 1 as a choice', async () => {
        render(<CheckInForm/>)

        tapOne(MOOD)
        tapOne(PAIN)

        expect(await submit()).toMatchObject({ moodScore: 1, painLevel: 1 })
    })

    it('sends no energy when it was not chosen', async () => {
        render(<CheckInForm/>)

        move(MOOD)
        move(PAIN)

        expect((await submit()).energyLevel).toBeUndefined()
    })

    it('names each slider thumb for a screen reader', () => {
        render(<CheckInForm/>)

        expect(getSlider(MOOD)).toHaveAttribute('aria-label', checkInLocales.mood.label)
        expect(getSlider(PAIN)).toHaveAttribute('aria-label', checkInLocales.pain.label)
    })

    it('starts with the optional details closed', () => {
        render(<CheckInForm/>)

        expect(getToggle()).toHaveAttribute('aria-expanded', 'false')
        fireEvent.click(getToggle())
        expect(getToggle()).toHaveAttribute('aria-expanded', 'true')
    })

    it('shows the saved values when editing today', async () => {
        render(<CheckInForm latestCheckIn={todayCheckIn}/>)

        // Saved details are filled in, and still folded
        expect(getToggle()).toHaveAttribute('aria-expanded', 'false')
        expect(getSlider(ENERGY)).toHaveAttribute('aria-valuenow', '6')
        expect(await submit()).toMatchObject({
            moodScore: 7,
            painLevel: 3,
            energyLevel: 6
        })
    })
})
