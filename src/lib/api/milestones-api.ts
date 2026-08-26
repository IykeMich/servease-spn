import { apiClient } from "@/lib/api/client"
import type { SpnApiMilestonePortalResponse } from "@/type/spn-api"

export const milestonesApi = {
  getMyMilestones() {
    return apiClient.get("api/v1/spn/milestones").json<SpnApiMilestonePortalResponse>()
  },
}
