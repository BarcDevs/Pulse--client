// Illustrative only: score changes from today's value over the following days.
// Positive means better, so the chart flips them for scores where lower is better.
// Drawn greyed out and labelled as a sample, never as the user's data
export const SAMPLE_WEEK_OFFSETS = [0, 1, -1, 1, 2, 0, 2]

// The demo week of the sample block on `/start`: scores out of 10. The insight
// line under it says pain drops by 2 on walk days, so each walk day is 2 below
// the day before it
export const SAMPLE_BLOCK_PAIN = [7, 5, 7, 7, 5, 6, 4]
export const SAMPLE_BLOCK_MOOD = [6, 8, 6, 6, 8, 7, 9]
export const SAMPLE_BLOCK_ENERGY = [3, 5, 3, 4, 6, 4, 6]
export const SAMPLE_BLOCK_WALK_DAYS = [1, 4, 6]
// Any Sunday: only the weekday names of the demo week are shown
export const SAMPLE_BLOCK_FIRST_DAY = Date.UTC(
    2026,
    0,
    4
)
