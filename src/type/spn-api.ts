export type SpnApiTier = "bronze" | "silver" | "gold" | "platinum"

export type SpnApiProviderStatus = "active" | "suspended" | "under_review" | "inactive"

export type SpnApiErrorCode =
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "validation_failed"
  | "internal_error"
  | "upstream_error"
  | "insufficient_balance"
  | "rate_limited"

export interface SpnApiValidationIssue {
  field: string
  code: "required" | "invalid_format" | "invalid_value" | "invalid_length" | "out_of_range" | "must_be_future"
  message: string
}

export interface SpnApiErrorResponse {
  error: {
    code: SpnApiErrorCode
    message: string
    fields?: SpnApiValidationIssue[]
  }
}

// Amounts are exact decimals encoded as JSON strings by the API to avoid
// floating-point precision loss; parse with parseDecimal() before doing math.
export type SpnApiDecimalString = string

export interface SpnApiProfile {
  providerId: string
  userId: string
  spnTier: SpnApiTier
  spnStatus: SpnApiProviderStatus
  jobsCompleted: number
  cumulativeEarnings: SpnApiDecimalString
  incentiveBalance: SpnApiDecimalString
  incentivePaid: SpnApiDecimalString
  referralCode: string
  referredBy: string | null
  isVerified: boolean
  isAmbassador: boolean
  nextTier: SpnApiTier | null
  jobsToNextTier: number | null
  earningsToNextTier: SpnApiDecimalString | null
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
  minEarnings: SpnApiDecimalString
  status: "completed" | "current" | "locked"
}

export interface SpnApiReferralStep {
  threshold: 5 | 20 | 50
  rewardAmount: SpnApiDecimalString
  achieved: boolean
  unlocksAmbassador: boolean
}

export interface SpnApiReferralsSummary {
  made: number
  nextReward: SpnApiDecimalString | null
  remainingToNext: number | null
  steps: SpnApiReferralStep[]
}

export interface SpnApiNextMilestone {
  milestoneId: string
  type: "job_count" | "revenue"
  label: string
  rewardAmount: SpnApiDecimalString
  thresholdValue: SpnApiDecimalString
  jobsRemaining?: number
  earningsRemaining?: SpnApiDecimalString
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
  rewardEarnings: SpnApiDecimalString
  nextTier: SpnApiTier | null
  jobsToNextTier: number | null
  earningsCurrent: SpnApiDecimalString
  earningsTarget: SpnApiDecimalString | null
  advanceHint?: string
  climb: SpnApiClimbStep[]
  milestonesInProgress: number
  badgesEarned: number
  referrals: SpnApiReferralsSummary
  nextMilestone?: SpnApiNextMilestone
}

export interface SpnApiMilestonePortalItem {
  milestoneId: string
  type: "job_count" | "revenue"
  title: string
  status: "completed" | "up_next" | "locked"
  rewardAmount: SpnApiDecimalString
  current: SpnApiDecimalString
  target: SpnApiDecimalString
  remaining: SpnApiDecimalString
  progressPercent: number
  perk?: string
  unlocksTier?: SpnApiTier | null
  achievedAt?: string | null
}

export interface SpnApiMilestonePortalTab {
  achieved: number
  total: number
  reward: SpnApiDecimalString
  emptyHint?: string
  items: SpnApiMilestonePortalItem[]
}

export interface SpnApiMilestonePortalResponse {
  providerId: string
  jobsCompleted: number
  cumulativeEarnings: SpnApiDecimalString
  totalReward: SpnApiDecimalString
  jobs: SpnApiMilestonePortalTab
  earnings: SpnApiMilestonePortalTab
}

export interface SpnApiBadgeItem {
  id: string
  kind: "tier" | "job_count" | "revenue" | "verified" | "ambassador"
  title: string
  unlocked: boolean
  earnedAt?: string | null
  tier?: SpnApiTier
}

export interface SpnApiBadgesResponse {
  earned: number
  total: number
  tiers: SpnApiBadgeItem[]
  milestones: SpnApiBadgeItem[]
  special: SpnApiBadgeItem[]
}

export interface SpnApiLeaderboardEntry {
  rank: number | null
  providerId: string
  userId: string
  name: string
  trade: string
  avatarUrl: string | null
  tier: SpnApiTier
  jobsCompleted: number
  isYou: boolean
}

export interface SpnApiLeaderboardPeriod {
  year: number
  month: number
  startsAt: string
  endsAt: string
  timeZone: string
}

export interface SpnApiCurrentLeaderboardProvider extends SpnApiLeaderboardEntry {
  eligible: boolean
  message: string | null
}

export interface SpnApiLeaderboardResponse {
  period: SpnApiLeaderboardPeriod
  topProviders: SpnApiLeaderboardEntry[]
  currentProvider: SpnApiCurrentLeaderboardProvider
  refreshedAt: string
}

export interface SpnApiReferralInvitee {
  referralId: string
  userId: string
  providerId: string
  name: string
  avatarUrl?: string | null
  date: string
  jobsCompleted: number
  status: "pending" | "qualifying" | "rewarded"
}

export interface SpnApiReferralPortalResponse {
  referralCode: string
  made: number
  nextReward: SpnApiDecimalString | null
  remainingToNext: number | null
  steps: SpnApiReferralStep[]
  referrals: SpnApiReferralInvitee[]
}

export interface SpnApiReferralCode {
  referralCode: string
}

export interface SpnApiRegisterRequest {
  referralCode?: string
}
