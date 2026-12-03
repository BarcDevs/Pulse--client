'use client'

import { AdditionalAction } from '@/types/actionMenu'

import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

import {
    DESTRUCTIVE_CLASS,
    DESTRUCTIVE_ICON_CLASS
} from '@/constants/actionsMenu'

type AdditionalActionMenuItemProps = {
    action: AdditionalAction
    onSelectAction: (action: AdditionalAction) => void
}

export const AdditionalActionMenuItem = ({
    action,
    onSelectAction
}: AdditionalActionMenuItemProps) => (
    <DropdownMenuItem
        className={
            action.destructive
                ? DESTRUCTIVE_CLASS
                : ''
        }
        onClick={(event) => {
            event.stopPropagation()
            onSelectAction(action)
        }}
    >
        <action.icon
            size={14}
            className={
                action.destructive
                    ? DESTRUCTIVE_ICON_CLASS
                    : ''
            }
        />
        {action.label}
    </DropdownMenuItem>
)
