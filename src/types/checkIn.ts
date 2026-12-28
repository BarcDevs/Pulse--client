export type CheckInInsightType = 'MOOD_DROP_ALERT' | 'MOTIVATIONAL' | 'WEEKLY_SUMMARY' | 'BAD_DAY_SUPPORT'

export type CheckInInsight = {
    id: string
    checkInId: string
    type: CheckInInsightType
    content: string
    title: string
    userId: string
    classification: string
    priority: 'high' | 'normal'
    metadata?: Record<string, unknown>
    createdAt: string
}

export type MoodPainSeriesPoint = {
    date: string
    originalDate: string
    mood: number | null
    pain: number | null
    energy?: number | null
}

export type InsightsStatus = 'pending' | 'ready'

export type CheckIn = {
    id: string
    userId: string
    checkInDate: string
    moodScore: number
    painLevel: number
    energyLevel?: number | null
    activities: string[]
    notes?: string
    insights?: CheckInInsight[]
    insightsStatus?: InsightsStatus
    createdAt: string
    updatedAt: string
}

export type TrendPoint = {
    date: string
    actual: number | null
    target?: number
}

export type CheckInStats = {
    totalCheckIns: number
    averageMoodScore: number
    averagePainLevel: number
    averageEnergyLevel?: number | null
    topActivities: string[]
    currentStreak: number
    longestStreak: number
    moodTrend: TrendPoint[]
    painTrend: TrendPoint[]
}

