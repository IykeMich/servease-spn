export type SpnApiTier = "bronze" | "silver" | "gold" | "platinum"

export type SpnApiProviderStatus = "active" | "suspended" | "under_review" | "inactive"

export type SpnApiErrorCode =
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "validation_failed"
  | "internal_error"
  | "upstream_error"

export interface SpnApiErrorResponse {
  error: {
    code: SpnApiErrorCode
    message: string
  }
}

export interface SpnApiProfile {
  providerId: string
  userId: string
  spnTier: SpnApiTier
  spnStatus: SpnApiProviderStatus
  jobsCompleted: number
  cumulativeEarnings: number
  incentiveBalance: number
  incentivePaid: number
  referralCode: string
  referredBy: string | null
  isVerified: boolean
  isAmbassador: boolean
  nextTier: SpnApiTier | null
  jobsToNextTier: number | null
  earningsToNextTier: number | null
  tierUpdatedAt: string
  createdAt: string
}

export interface SpnApiPortalUser {
  userId: string
  email?: string
  firstName?: string
  lastName?: string
  userType: "PROVIDER"
}

export interface SpnApiPortalSession {
  accessToken: string
  refreshToken: string
  accessTokenExpiresIn?: number
  refreshTokenExpiresIn?: number
  user: SpnApiPortalUser
  profile: SpnApiProfile
}

export interface SpnApiPortalTokenPair {
  accessToken: string
  refreshToken: string
  accessTokenExpiresIn?: number
  refreshTokenExpiresIn?: number
}

export interface SpnApiPasswordLoginRequest {
  username: string
  password: string
}

export interface SpnApiGoogleLoginRequest {
  idToken: string
}

export interface SpnApiAppleLoginRequest {
  identityToken: string
  firstName?: string
  lastName?: string
}

export interface SpnApiRefreshRequest {
  refreshToken: string
}

export interface SpnApiClimbStep {
  tier: SpnApiTier
  minJobs: number
  minEarnings: number
  status: "completed" | "current" | "locked"
}

export interface SpnApiReferralStep {
  threshold: 5 | 20 | 50
  rewardAmount: number
  achieved: boolean
  unlocksAmbassador: boolean
}

export interface SpnApiReferralsSummary {
  made: number
  nextReward: number | null
  remainingToNext: number | null
  steps: SpnApiReferralStep[]
}

export interface SpnApiNextMilestone {
  milestoneId: string
  type: "job_count" | "revenue"
  label: string
  rewardAmount: number
  thresholdValue: number
  jobsRemaining?: number
  earningsRemaining?: number
  unlocksTier: SpnApiTier | null
}

export interface SpnApiOverview {
  providerId: string
  userId: string
  ranked: boolean
  headline: string
  currentTier: SpnApiTier | null
  cta?: string
  progressPercent: number
  jobsCompleted: number
  rewardEarnings: number
  nextTier: SpnApiTier | null
  jobsToNextTier: number | null
  earningsCurrent: number
  earningsTarget: number | null
  advanceHint?: string
  climb: SpnApiClimbStep[]
  milestonesInProgress: number
  badgesEarned: number
  referrals: SpnApiReferralsSummary
  nextMilestone?: SpnApiNextMilestone
}
