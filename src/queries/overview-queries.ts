import { useQuery } from "@tanstack/react-query"
import { overviewApi } from "@/lib/api/overview-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { overviewKeys } from "@/queries/keys"

const getOverview = withDomainError(overviewApi.getOverview)

export function useOverviewQuery() {
  return useQuery({
    queryKey: overviewKeys.overview,
    queryFn: getOverview,
  })
}
