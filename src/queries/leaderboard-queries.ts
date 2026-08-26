import { useQuery } from "@tanstack/react-query"
import { leaderboardApi, type SpnApiLeaderboardParams } from "@/lib/api/leaderboard-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { leaderboardKeys } from "@/queries/keys"

const getLeaderboard = withDomainError(leaderboardApi.getLeaderboard)

export function useLeaderboardQuery(params: SpnApiLeaderboardParams = {}) {
  return useQuery({
    queryKey: leaderboardKeys.list(params),
    queryFn: () => getLeaderboard(params),
  })
}
