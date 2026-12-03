'use client'

import { useTranslations } from 'next-intl'

import { Control } from 'react-hook-form'

import { DatePickerInput } from '@/components/shared/inputs/DatePickerInput'
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from '@/components/ui/form'

import { goalsLocales } from '@/locales/goalsLocales'
import { GoalSchema } from '@/validations/forms/goalSchema'

type GoalTargetDateFieldProps = {
    control: Control<GoalSchema>
}

export const GoalTargetDateField = ({
    control
}: GoalTargetDateFieldProps) => {
    const t = useTranslations()

    return (
        <FormField
            control={control}
            name={'targetDate'}
            render={({ field }) => (
                <FormItem>
                    <FormLabel>
                        {t(goalsLocales.goalForm.fields.targetDateLabel)}
                    </FormLabel>
                    <FormControl>
                        <DatePickerInput
                            value={field.value}
                            onChangeAction={field.onChange}
                            onBlurAction={field.onBlur}
                        />
                    </FormControl>
                    <FormMessage/>
                </FormItem>
            )}
        />
    )
}
