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

// TODO(orval): replace with useGetMilestones("jobs")
export const milestonesJobsMock: MilestoneCategoryData = {
  id: "jobs",
  achievedCount: 2,
  totalCount: 3,
  totalEarningsLabel: "₦320K",
  thresholds: [
    {
      id: "jobs-500",
      title: "500 Jobs",
      rewardAmount: "₦100,000",
      status: "upNext",
      subtitle: "Also unlocks Platinum Eligibilty",
      currentProgressLabel: "263/500",
      remainingLabel: "237 jobs to go.",
      progressPercent: 53,
    },
    {
      id: "jobs-200",
      title: "200 Jobs",
      rewardAmount: "₦50,000",
      status: "achieved",
      achievedDateLabel: "Achieved 02 June, 2026 . Silver Eligibility",
    },
    {
      id: "jobs-100",
      title: "100 Jobs",
      rewardAmount: "₦20,000",
      status: "achieved",
      achievedDateLabel: "Achieved 14 March, 2026 . Silver Eligibility",
    },
  ],
}

// TODO(orval): replace with useGetMilestones("earnings")
export const milestonesEarningsMock: MilestoneCategoryData = {
  id: "earnings",
  achievedCount: 2,
  totalCount: 4,
  totalEarningsLabel: "₦320K",
  thresholds: [
    {
      id: "earnings-100m",
      title: "₦100M Earned",
      rewardAmount: "₦1,000,000",
      status: "locked",
      subtitle: "₦87.5M to go . Elite Badge . Growth PKG",
    },
    {
      id: "earnings-50m",
      title: "₦50M Earned",
      rewardAmount: "₦100,000",
      status: "upNext",
      subtitle: "Also unlocks Premium Status",
      currentProgressLabel: "₦12.4M / ₦50M",
      remainingLabel: "₦37.5M to go.",
      progressPercent: 25,
    },
    {
      id: "earnings-10m",
      title: "₦10M Earned",
      rewardAmount: "₦200,000",
      status: "achieved",
      achievedDateLabel: "Achieved 18 June, 2026 . Silver Eligibility",
    },
    {
      id: "earnings-1m",
      title: "₦1M Earned",
      rewardAmount: "₦50,000",
      status: "achieved",
      achievedDateLabel: "Achieved 22 Feb, 2026 . Social Spotlight",
    },
  ],
}

// TODO(orval): replace with useGetMilestones("jobs") empty-state response
export const milestonesJobsEmptyMock: MilestoneCategoryData = {
  id: "jobs",
  achievedCount: 0,
  totalCount: 3,
  totalEarningsLabel: "₦0",
  thresholds: [
    {
      id: "jobs-100-empty",
      title: "100 Jobs",
      rewardAmount: "+₦20,000",
      status: "upNext",
      subtitle: "Also unlocks Silver Eligibility",
      currentProgressLabel: "0/100",
      progressPercent: 0,
    },
    {
      id: "jobs-200-empty",
      title: "200 Jobs",
      rewardAmount: "+₦50,000",
      status: "locked",
    },
    {
      id: "jobs-500-empty",
      title: "500 Jobs",
      rewardAmount: "+₦100,000",
      status: "locked",
    },
  ],
}

// TODO(orval): replace with useGetMilestones("earnings") empty-state response
export const milestonesEarningsEmptyMock: MilestoneCategoryData = {
  id: "earnings",
  achievedCount: 0,
  totalCount: 4,
  totalEarningsLabel: "₦0",
  thresholds: [
    {
      id: "earnings-1m-empty",
      title: "₦1M Earned",
      rewardAmount: "+₦50,000",
      status: "upNext",
      subtitle: "Also unlocks Silver Eligibility",
      currentProgressLabel: "₦0 / ₦1M",
      progressPercent: 0,
    },
    {
      id: "earnings-10m-empty",
      title: "₦10M Earned",
      rewardAmount: "+₦200,000",
      status: "locked",
    },
    {
      id: "earnings-50m-empty",
      title: "₦50M Earned",
      rewardAmount: "+₦100,000",
      status: "locked",
    },
    {
      id: "earnings-100m-empty",
      title: "₦100M Earned",
      rewardAmount: "+₦1,000,000",
      status: "locked",
    },
  ],
}

// TODO(orval): replace with useGetMilestonesEmptyBanner("jobs")
export const milestonesJobsEmptyBanner: MilestoneEmptyBanner = {
  title: "No milestones reached yet",
  description: "Your first reward unlocks at 100 completed jobs. Every job counts toward it.",
}

// TODO(orval): replace with useGetMilestonesEmptyBanner("earnings")
export const milestonesEarningsEmptyBanner: MilestoneEmptyBanner = {
  title: "No milestones reached yet",
  description: "Your first reward unlocks at ₦1M earned. Every naira counts toward it.",
}
