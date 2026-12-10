import { useTranslations } from 'next-intl'

import { RichText } from '@/components/shared/content/RichText'
import { Checkbox } from '@/components/ui/checkbox'

type ConsentCheckboxProps = {
    id: string
    labelKey: string
    checked: boolean
    onCheckedChangeAction: (checked: boolean) => void
}

export const ConsentCheckbox = ({
    id,
    labelKey,
    checked,
    onCheckedChangeAction
}: ConsentCheckboxProps) => {
    const t = useTranslations()

    return (
        <div className={'flex items-start gap-2'}>
            <Checkbox
                id={id}
                data-testid={id}
                checked={checked}
                onCheckedChange={(next) => onCheckedChangeAction(next === true)}
                className={'mt-1'}
            />
            <label
                htmlFor={id}
                className={'text-sm leading-snug'}
            >
                <RichText
                    text={t.raw(labelKey) as string}
                    openInNewTab
                />
            </label>
        </div>
    )
}
