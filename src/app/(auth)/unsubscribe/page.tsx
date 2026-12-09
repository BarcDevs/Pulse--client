import { UnsubscribeReminders } from '@/components/auth/UnsubscribeReminders'

type UnsubscribePageProps = {
    searchParams: Promise<{ token?: string }>
}

const UnsubscribePage = async ({
    searchParams
}: UnsubscribePageProps) => {
    const { token } = await searchParams

    return <UnsubscribeReminders token={token}/>
}

export default UnsubscribePage
