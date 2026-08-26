import { apiClient } from "@/lib/api/client"
import type { SpnApiLeaderboardResponse } from "@/type/spn-api"

export const leaderboardApi = {
  getLeaderboard() {
    return apiClient.get("api/v1/spn/leaderboard").json<SpnApiLeaderboardResponse>()
  },
}
