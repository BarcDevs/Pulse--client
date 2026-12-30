import { ComponentProps } from 'react'

import { Slider as UiSlider } from '@/components/ui/slider'

import { cn } from '@/lib/utils'

type SliderProps = ComponentProps<typeof UiSlider> & {
    thumbLabel?: string
}

const designStyles = '[&_[data-slot=slider-track]]:h-1! [&_[data-slot=slider-thumb]]:size-4.5! [&_[data-slot=slider-thumb]]:border-[2.5px]! [&_[data-slot=slider-thumb]]:border-white! [&_[data-slot=slider-thumb]]:bg-(--slider-color) [&_[data-slot=slider-thumb]]:shadow-slider-thumb'

export const Slider = ({
    className,
    thumbLabel,
    ...props
}: SliderProps) => (
    <UiSlider
        className={cn(designStyles, className)}
        // The thumb is what a screen reader reads, and ui/slider gives it no name
        ref={(root) => {
            if (thumbLabel) root?.querySelector('[role="slider"]')?.setAttribute('aria-label', thumbLabel)
        }}
        {...props}
    />
)
