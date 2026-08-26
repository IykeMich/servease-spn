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

// PBP - pending backend provision: spn-provider.yaml has no endpoint for the
// topbar's date-range filter. Wire this to a real query once one exists.
export const spnDateRangeLabelMock = "30th May 2025"

// PBP - pending backend provision: spn-provider.yaml has no notifications
// endpoint at all. Replace with a real feed once the backend exposes one.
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
