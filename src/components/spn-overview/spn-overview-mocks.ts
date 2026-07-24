export type SpnOverviewStatus = "loading" | "empty" | "error" | "loaded"

export type SpnTierLevel = "Bronze" | "Silver" | "Gold" | "Platinum"

export interface SpnProviderProfile {
  fullName: string
  role: string
  initials: string
}

export interface SpnTierProgress {
  currentTier: SpnTierLevel
  tierPercent: number
  jobsCompleted: number
  rewardEarnings: string
  nextTierCopy: string
  earningsCurrent: string
  earningsTarget: string
  earningsPercent: number
}

export interface SpnClimbTier {
  tier: SpnTierLevel
  requirement: string
  jobsRequirement: string
  isCurrent: boolean
  isLocked: boolean
}

export interface SpnReferralMilestone {
  threshold: number
  achieved: boolean
}

export interface SpnReferralProgress {
  referralsMade: number
  nextRewardCopy: string
  milestones: SpnReferralMilestone[]
}

export interface SpnNextMilestone {
  rewardAmount: string
  jobsCompletedCopy: string
  jobsRemainingCopy: string
  progressPercent: number
}

export type SpnNotificationIcon = "trophy" | "referral" | "trending-up" | "payout" | "badge"

export interface SpnNotification {
  id: string
  icon: SpnNotificationIcon
  title: string
  body: string
  timestamp: string
  isUnread: boolean
}

// TODO(orval): replace with useGetSpnProviderProfile()
export const spnProviderProfileMock: SpnProviderProfile = {
  fullName: "Linda Okoye",
  role: "Provider",
  initials: "LO",
}

// TODO(orval): replace with useGetSpnTierProgress()
export const spnTierProgressMock: SpnTierProgress = {
  currentTier: "Gold",
  tierPercent: 53,
  jobsCompleted: 263,
  rewardEarnings: "₦85,000",
  nextTierCopy: "237 jobs to Platinum",
  earningsCurrent: "₦2.9M",
  earningsTarget: "₦50M",
  earningsPercent: 23,
}

// TODO(orval): replace with useGetSpnClimbTiers()
export const spnClimbTiersMock: SpnClimbTier[] = [
  { tier: "Platinum", requirement: "+500 Jobs · ₦50M", jobsRequirement: "500+ Jobs", isCurrent: false, isLocked: true },
  { tier: "Gold", requirement: "+250 Jobs · ₦10M", jobsRequirement: "250+ Jobs", isCurrent: true, isLocked: false },
  { tier: "Silver", requirement: "+100 Jobs · ₦1M+", jobsRequirement: "100+ Jobs", isCurrent: false, isLocked: false },
  { tier: "Bronze", requirement: "+25 Jobs", jobsRequirement: "25+ Jobs", isCurrent: false, isLocked: false },
]

// TODO(orval): replace with useGetSpnMilestonesSummary()
export const spnMilestonesInProgressMock = 3

// TODO(orval): replace with useGetSpnBadgesSummary()
export const spnBadgesEarnedMock = 6

// TODO(orval): replace with useGetSpnReferralProgress()
export const spnReferralProgressMock: SpnReferralProgress = {
  referralsMade: 5,
  nextRewardCopy: "15 more to unlock ₦50,000",
  milestones: [
    { threshold: 5, achieved: true },
    { threshold: 20, achieved: false },
    { threshold: 50, achieved: false },
  ],
}

// TODO(orval): replace with useGetSpnNextMilestone()
export const spnNextMilestoneMock: SpnNextMilestone = {
  rewardAmount: "₦100,000",
  jobsCompletedCopy: "500 Jobs Completed",
  jobsRemainingCopy: "237 jobs to go - also unlocks Platinum eligibility.",
  progressPercent: 31,
}

// TODO(orval): replace with useGetSpnDateRange()
export const spnDateRangeLabelMock = "30th May 2025"

// TODO(orval): replace with useGetSpnNotifications()
export const spnNotificationsMock: SpnNotification[] = [
  {
    id: "1",
    icon: "trophy",
    title: "Achievement unlocked!",
    body: "You've completed 200 jobs. ₦50,000 has been added to your reward balance.",
    timestamp: "12:00pm",
    isUnread: true,
  },
  {
    id: "2",
    icon: "referral",
    title: "Referral qualified.",
    body: "Chiamaka Obi just completed her first job. She's now qualifying toward your next referral reward.",
    timestamp: "12:00pm",
    isUnread: true,
  },
  {
    id: "3",
    icon: "trending-up",
    title: "Almost there.",
    body: "You're only 237 jobs away from Platinum tier.",
    timestamp: "12:00pm",
    isUnread: true,
  },
  {
    id: "4",
    icon: "payout",
    title: "Payout sent.",
    body: "Your SPN reward payout of ₦40,000 has been sent to your wallet.",
    timestamp: "12:00pm",
    isUnread: false,
  },
  {
    id: "5",
    icon: "badge",
    title: "Congratulations! You've reached SPN Gold.",
    body: "Keep going — Platinum is next.",
    timestamp: "12:00pm",
    isUnread: false,
  },
  {
    id: "6",
    icon: "badge",
    title: "Referral reward credited.",
    body: "Your referral just qualified! ₦10,000 has been added to your reward balance.",
    timestamp: "12:00pm",
    isUnread: false,
  },
]
