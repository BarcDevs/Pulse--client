import { checkInFormSchema } from '@/config/schema/checkInForm'

export const { min: SCORE_MIN, max: SCORE_MAX } = checkInFormSchema.moodScore

// Distance from the top of a score chart, in percent
export const getScoreTop = (score: number) => (SCORE_MAX - score) / (SCORE_MAX - SCORE_MIN) * 100

export const getDayStart = (day: number, days: number) => day / (days - 1) * 100
