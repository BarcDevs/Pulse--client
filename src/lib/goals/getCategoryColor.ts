import { GoalCategory } from '@/types/goals'

export const getCategoryColor = (
    category: GoalCategory
) => {
    switch (category) {
        case GoalCategory.PHYSICAL:
            return 'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80 [&:hover]:text-on-secondary-container'
        case GoalCategory.MENTAL:
            return 'bg-tertiary-fixed text-tertiary hover:bg-tertiary-fixed/80 [&:hover]:text-tertiary dark:bg-tertiary-container dark:text-on-tertiary-container dark:hover:bg-tertiary-container/80 dark:[&:hover]:text-on-tertiary-container'
        case GoalCategory.LIFESTYLE:
            return 'bg-primary-light text-primary hover:bg-primary-light/80 [&:hover]:text-primary dark:text-on-primary-container dark:[&:hover]:text-on-primary-container'
    }
}
