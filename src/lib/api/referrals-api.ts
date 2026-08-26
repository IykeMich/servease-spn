import { apiClient } from "@/lib/api/client"
import type { SpnApiReferralCode, SpnApiReferralPortalResponse } from "@/type/spn-api"

const REFERRALS_BASE_PATH = "api/v1/spn"

export const referralsApi = {
  getMyReferrals() {
    return apiClient.get(`${REFERRALS_BASE_PATH}/referrals`).json<SpnApiReferralPortalResponse>()
  },

  generateReferralCode() {
    return apiClient.post(`${REFERRALS_BASE_PATH}/referral/generate`).json<SpnApiReferralCode>()
  },
}
