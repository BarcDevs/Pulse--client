import { useId } from 'react'

import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'

type AccessibilityToggleRowProps = {
    label: string
    checked: boolean
    onToggleAction: () => void
}

export const AccessibilityToggleRow = ({
    label,
    checked,
    onToggleAction
}: AccessibilityToggleRowProps) => {
    const id = useId()

    return (
        <div className={'flex items-center justify-between gap-3'}>
            <Label
                htmlFor={id}
                className={'text-sm font-medium'}
            >
                {label}
            </Label>
            <Switch
                id={id}
                checked={checked}
                onCheckedChange={onToggleAction}
            />
        </div>
    )
}
