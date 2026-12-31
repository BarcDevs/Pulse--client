type CategoryGroup = 'Recovery' | 'Health' | 'Community'

type CategoryColor = {
    bg: string
    text: string
}

type Category = {
    key: string
    group: CategoryGroup
    color: CategoryColor
}

const categories: Category[] = [
    {
        key: 'recovery',
        group: 'Recovery',
        color: {
            bg: 'var(--cat-recovery-bg)',
            text: 'var(--cat-recovery-fg)'
        }
    },
    {
        key: 'therapy',
        group: 'Recovery',
        color: {
            bg: 'var(--cat-therapy-bg)',
            text: 'var(--cat-therapy-fg)'
        }
    },
    {
        key: 'milestones',
        group: 'Recovery',
        color: {
            bg: 'var(--cat-milestones-bg)',
            text: 'var(--cat-milestones-fg)'
        }
    },
    {
        key: 'mental',
        group: 'Health',
        color: {
            bg: 'var(--cat-mental-bg)',
            text: 'var(--cat-mental-fg)'
        }
    },
    {
        key: 'lifestyle',
        group: 'Health',
        color: {
            bg: 'var(--cat-lifestyle-bg)',
            text: 'var(--cat-lifestyle-fg)'
        }
    },
    {
        key: 'support',
        group: 'Community',
        color: {
            bg: 'var(--cat-support-bg)',
            text: 'var(--cat-support-fg)'
        }
    },
    {
        key: 'questions',
        group: 'Community',
        color: {
            bg: 'var(--cat-questions-bg)',
            text: 'var(--cat-questions-fg)'
        }
    },
    {
        key: 'stories',
        group: 'Community',
        color: {
            bg: 'var(--cat-stories-bg)',
            text: 'var(--cat-stories-fg)'
        }
    },
    {
        key: 'wellness',
        group: 'Health',
        color: {
            bg: 'var(--cat-wellness-bg)',
            text: 'var(--cat-wellness-fg)'
        }
    },
    {
        key: 'discussion',
        group: 'Community',
        color: {
            bg: 'var(--cat-discussion-bg)',
            text: 'var(--cat-discussion-fg)'
        }
    },
    {
        key: 'sharedProgress',
        group: 'Community',
        color: {
            bg: 'var(--cat-sharedProgress-bg)',
            text: 'var(--cat-sharedProgress-fg)'
        }
    }
]

export const getCategory = (
    key: string
) => categories.find(category => category.key === key)
export default categories
