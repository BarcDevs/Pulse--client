'use client'

import {
    forwardRef,
    type Ref
} from 'react'

import { useTranslations } from 'next-intl'

import type { CheckInStats } from '@/types/checkIn'

import { ShareProgressMoodChart } from '@/components/progress/share/ShareProgressMoodChart'

import {
    cardStyle,
    chartWrapperStyle,
    ctaStyle,
    footerStyle,
    headerStyle,
    logoStyle,
    statCardStyle,
    statLabelStyle,
    statsGridStyle,
    statValueStyle,
    streakPillStyle,
    taglineStyle,
    titleStyle,
    titleWrapperStyle
} from '@/constants/shareProgressCardStyles'

import { appSettings } from '@/config/appSettings'

import { progressLocales } from '@/locales/progressLocales'

type ShareProgressCardProps = {
    stats: CheckInStats
    milestonesCompleted?: number
    userName?: string
}

export const ShareProgressCard =
    forwardRef<
        HTMLDivElement | null,
        ShareProgressCardProps
    >(
        (
            {
                stats,
                milestonesCompleted,
                userName
            }:
            ShareProgressCardProps,
            ref: Ref<HTMLDivElement | null>
        ) => {
            const t = useTranslations()

            return (
                <div ref={ref} style={cardStyle}>
                    <div style={headerStyle}>
                        <img
                            src={'/logos/PulseLogoNoCaption.webp'}
                            alt={appSettings.brandName}
                            style={logoStyle}
                        />
                        <div style={titleWrapperStyle}>
                            <h2 style={titleStyle}>
                                {t(progressLocales.share.title)}
                                {userName && (
                                    <span style={{ fontSize: '0.75em' }}>
                                    {` • ${userName}`}
                                </span>
                                )}
                            </h2>
                            <div style={streakPillStyle}>
                                🔥 {stats.currentStreak} {t(progressLocales.share.streakUnit)}
                            </div>
                        </div>
                    </div>

                    <div style={chartWrapperStyle}>
                        <ShareProgressMoodChart moodTrend={stats.moodTrend}/>
                    </div>

                    <div style={statsGridStyle}>
                        <div style={statCardStyle}>
                            <p style={statValueStyle}>
                                {stats.currentStreak}
                            </p>
                            <p style={statLabelStyle}>
                                {t(progressLocales.share.currentStreakLabel)}
                            </p>
                        </div>
                        <div style={statCardStyle}>
                            <p style={statValueStyle}>
                                {stats.averageMoodScore.toFixed(1)}
                            </p>
                            <p style={statLabelStyle}>
                                {t(progressLocales.share.averageMoodLabel)}
                            </p>
                        </div>
                        <div style={statCardStyle}>
                            <p style={statValueStyle}>
                                {milestonesCompleted ?? 0}
                            </p>
                            <p style={statLabelStyle}>
                                {t(progressLocales.share.milestonesLabel)}
                            </p>
                        </div>
                    </div>

                    <div style={footerStyle}>
                        <p style={taglineStyle}>
                            {t(progressLocales.share.tagline)}
                        </p>
                        <p style={ctaStyle}>
                            {t(progressLocales.share.cta, {
                                brandName: appSettings.brandName
                            })}
                        </p>
                    </div>
                </div>
            )
        }
    )

ShareProgressCard.displayName = 'ShareProgressCard'
