import { apiClient } from "@/lib/api/client"
import type { SpnApiOverview } from "@/type/spn-api"

export const overviewApi = {
  getOverview() {
    return apiClient.get("api/v1/spn/overview").json<SpnApiOverview>()
  },
}
