import { Skeleton } from '@/components/ui/skeleton'

export const CheckInFormSkeletons = () => (
    <div
        className={'space-y-6'}
        data-testid={'check-in-form-skeletons'}
    >
        <div className={'grid gap-4 sm:grid-cols-2'}>
            <Skeleton className={'h-40 rounded-xl'}/>
            <Skeleton className={'h-40 rounded-xl'}/>
        </div>
        <Skeleton className={'h-52 rounded-xl'}/>
        <Skeleton className={'h-48 rounded-xl'}/>
        <div className={'flex justify-center pt-4'}>
            <Skeleton className={'h-11 w-40 rounded-md'}/>
        </div>
    </div>
)
