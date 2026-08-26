import { useQuery } from "@tanstack/react-query"
import { badgesApi } from "@/lib/api/badges-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { badgesKeys } from "@/queries/keys"

const getMyBadges = withDomainError(badgesApi.getMyBadges)

export function useBadgesQuery() {
  return useQuery({
    queryKey: badgesKeys.mine,
    queryFn: getMyBadges,
  })
}
