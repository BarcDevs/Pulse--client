'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from '@/components/ui/breadcrumb'

import { useGoal } from '@/hooks/queries/useGoal'

import { ROUTES } from '@/constants/routes'

import { goalsLocales } from '@/locales/goalsLocales'

type GoalDetailBreadcrumbProps = {
    goalId: string
}

export const GoalDetailBreadcrumb = ({
    goalId
}: GoalDetailBreadcrumbProps) => {
    const t = useTranslations()
    const { data: goal } = useGoal(goalId)

    return (
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href={ROUTES.RECOVERY_GOALS}>
                            {t(goalsLocales.header.title)}
                        </Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator/>
                <BreadcrumbItem>
                    <BreadcrumbPage>
                        {goal?.title ?? ''}
                    </BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
    )
}
