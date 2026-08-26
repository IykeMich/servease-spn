import { HTTPError } from "ky"
import { apiClient } from "@/lib/api/client"
import type { SpnApiProfile, SpnApiRegisterRequest } from "@/type/spn-api"

export const profileApi = {
  // 409 (already enrolled) still returns the existing profile in its body,
  // so it's treated as a successful outcome rather than a failure.
  async register(payload?: SpnApiRegisterRequest): Promise<SpnApiProfile> {
    try {
      return await apiClient.post("api/v1/spn/register", payload ? { json: payload } : undefined).json<SpnApiProfile>()
    } catch (error) {
      if (error instanceof HTTPError && error.response.status === 409) {
        return error.data as SpnApiProfile
      }
      throw error
    }
  },

  getProfile(providerId: string) {
    return apiClient.get(`api/v1/spn/profile/${providerId}`).json<SpnApiProfile>()
  },
}
