import { apiClient } from "@/lib/api/client"
import type { SpnApiLeaderboardResponse } from "@/type/spn-api"

export interface SpnApiLeaderboardParams {
  year?: number
  month?: number
  search?: string
  limit?: number
}

function toSearchParams(params: SpnApiLeaderboardParams): URLSearchParams {
  const searchParams = new URLSearchParams()
  if (params.year != null) {
    searchParams.set("year", String(params.year))
  }
  if (params.month != null) {
    searchParams.set("month", String(params.month))
  }
  if (params.search) {
    searchParams.set("search", params.search)
  }
  if (params.limit != null) {
    searchParams.set("limit", String(params.limit))
  }
  return searchParams
}

export const leaderboardApi = {
  getLeaderboard(params: SpnApiLeaderboardParams = {}) {
    return apiClient.get("api/v1/spn/leaderboard", { searchParams: toSearchParams(params) }).json<SpnApiLeaderboardResponse>()
  },
}
