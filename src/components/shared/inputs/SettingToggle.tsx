import { ControlSwitch } from './ControlSwitch'

type SettingToggleProps = {
    label: string
    description?: string
    checked: boolean
    disabled?: boolean
    switchClassName?: string
    onChangeAction: (checked: boolean) => void
}

export const SettingToggle = ({
    label,
    description,
    checked,
    disabled,
    switchClassName,
    onChangeAction
}: SettingToggleProps) => (
    <div className={'flex items-center justify-between'}>
        <div>
            <h4 className={'font-medium text-foreground'}>
                {label}
            </h4>
            {description && (
                <p className={'text-sm text-muted-foreground'}>
                    {description}
                </p>
            )}
        </div>
        <ControlSwitch
            checked={checked}
            disabled={disabled}
            onCheckedChange={onChangeAction}
            className={switchClassName}
        />
    </div>
)
