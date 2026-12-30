'use client'

import { useTranslations } from 'next-intl'

import { TodayCheckInForm } from '@/components/checkIn/forms/TodayCheckInForm'

import { useCheckIn } from '@/context/CheckInContext'

import { checkInLocales } from '@/locales/checkInLocales'

const CheckInPage = () => {
    const t = useTranslations()
    const { isSubmitted } = useCheckIn()

    return (
        <div className={'flex-1 p-4 md:p-6'}>
            <div className={'mx-auto max-w-2xl'}>
                {/* On mobile the app header already shows this title and subtitle */}
                <div className={'mb-8 hidden text-center md:block'}>
                    <h1 className={'text-3xl font-semibold text-foreground'}>
                        {t(checkInLocales.pageTitle)}
                    </h1>
                    <p className={'mt-2 text-muted-foreground'}>
                        {t(checkInLocales.pageSubtitle)}
                    </p>
                </div>

                {isSubmitted
                    ? (
                        <p className={'text-center text-muted-foreground'}>
                            {t(checkInLocales.submittedFeedback)}
                        </p>
                    )
                    : <TodayCheckInForm/>
                }
            </div>
        </div>
    )
}

export default CheckInPage
