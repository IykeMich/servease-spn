export type MilestoneCategoryId = "jobs" | "earnings"

export interface MilestoneThreshold {
  id: string
  title: string
  rewardAmount: string
  status: "locked" | "upNext" | "achieved"
  subtitle?: string
  currentProgressLabel?: string
  remainingLabel?: string
  progressPercent?: number
  achievedDateLabel?: string
}

export interface MilestoneCategoryData {
  id: MilestoneCategoryId
  achievedCount: number
  totalCount: number
  totalEarningsLabel: string
  thresholds: MilestoneThreshold[]
}

export interface MilestoneEmptyBanner {
  title: string
  description: string
}
