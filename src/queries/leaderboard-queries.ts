import { useQuery } from "@tanstack/react-query"
import { leaderboardApi } from "@/lib/api/leaderboard-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { leaderboardKeys } from "@/queries/keys"

const getLeaderboard = withDomainError(leaderboardApi.getLeaderboard)

export function useLeaderboardQuery() {
  return useQuery({
    queryKey: leaderboardKeys.list,
    queryFn: getLeaderboard,
  })
}
