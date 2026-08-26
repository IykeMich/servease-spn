import { useQuery } from "@tanstack/react-query"
import { milestonesApi } from "@/lib/api/milestones-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { milestonesKeys } from "@/queries/keys"

const getMyMilestones = withDomainError(milestonesApi.getMyMilestones)

export function useMilestonesQuery() {
  return useQuery({
    queryKey: milestonesKeys.portal,
    queryFn: getMyMilestones,
  })
}
