import { useForm } from 'react-hook-form'
import {
    describe,
    expect,
    it,
    vi
} from 'vitest'

import { render, screen } from '@testing-library/react'

import { Form } from '@/components/ui/form'

import type { PostFormSchema } from '@/validations/forms/postFormSchema'

import { PostFormAnonymousToggle } from '../PostFormAnonymousToggle'

vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}))

const Harness = () => {
    const form = useForm<PostFormSchema>()
    return (
        <Form {...form}>
            <PostFormAnonymousToggle form={form}/>
        </Form>
    )
}

describe('PostFormAnonymousToggle', () => {
    it('uses a smaller switch than the settings toggles', () => {
        render(<Harness/>)
        const toggle = screen.getByRole('switch')
        expect(toggle).toHaveClass('scale-x-125', 'scale-y-125')
        expect(toggle).not.toHaveClass('scale-x-150')
    })
})
