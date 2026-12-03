'use client'

import { useTranslations } from 'next-intl'

import type { FilterType } from '@/types/community'

import { TabButton } from '@/components/shared/buttons/TabButton'

import { communityLocales } from '@/locales/communityLocales'

import { PostListCategoryFilter } from './PostListCategoryFilter'

const tabs = Object.keys({
    newest: true,
    popular: true,
    unanswered: true
}) as FilterType[]

type PostListFilterBarProps = {
    activeFilter: FilterType
    category: string | null
    onFilterChangeAction: (filter: FilterType) => void
    onCategoryChangeAction: (category: string | null) => void
}

export const PostListFilterBar = ({
    activeFilter,
    category,
    onFilterChangeAction,
    onCategoryChangeAction
}: PostListFilterBarProps) => {
    const t = useTranslations()

    return (
        <div className={'flex flex-wrap items-center border-b border-border'}>
            <div className={'flex flex-1'}>
                {tabs.map((tab) => (
                    <TabButton
                        key={tab}
                        isActive={activeFilter === tab}
                        onClick={() => onFilterChangeAction(tab)}
                    >
                        {t(communityLocales.posts.filterLabels[tab])}
                    </TabButton>
                ))}
            </div>
            <div className={'px-2 py-1.5 shrink-0'}>
                <PostListCategoryFilter
                    value={category}
                    onChangeAction={onCategoryChangeAction}
                />
            </div>
        </div>
    )
}
