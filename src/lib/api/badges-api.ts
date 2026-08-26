import { apiClient } from "@/lib/api/client"
import type { SpnApiBadgesResponse } from "@/type/spn-api"

export const badgesApi = {
  getMyBadges() {
    return apiClient.get("api/v1/spn/badges").json<SpnApiBadgesResponse>()
  },
}
