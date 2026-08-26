import type { SpnApiLeaderboardParams } from "@/lib/api/leaderboard-api"

export const authKeys = {
  me: ["auth", "me"] as const,
}

export const overviewKeys = {
  overview: ["overview"] as const,
}

export const milestonesKeys = {
  portal: ["milestones", "portal"] as const,
}

export const badgesKeys = {
  mine: ["badges", "mine"] as const,
}

export const leaderboardKeys = {
  list: (params: SpnApiLeaderboardParams = {}) => ["leaderboard", "list", params] as const,
}

export const referralsKeys = {
  portal: ["referrals", "portal"] as const,
}

export const profileKeys = {
  byId: (providerId: string) => ["profile", providerId] as const,
}
