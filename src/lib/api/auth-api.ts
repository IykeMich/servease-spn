import { apiClient } from "@/lib/api/client"
import type {
  SpnApiAppleLoginRequest,
  SpnApiGoogleLoginRequest,
  SpnApiPasswordLoginRequest,
  SpnApiPortalSession,
  SpnApiPortalTokenPair,
  SpnApiProfile,
  SpnApiRefreshRequest,
} from "@/type/spn-api"

const AUTH_BASE_PATH = "api/v1/spn/auth"

export const authApi = {
  login(payload: SpnApiPasswordLoginRequest) {
    return apiClient.post(`${AUTH_BASE_PATH}/login`, { json: payload }).json<SpnApiPortalSession>()
  },

  loginGoogle(payload: SpnApiGoogleLoginRequest) {
    return apiClient.post(`${AUTH_BASE_PATH}/google`, { json: payload }).json<SpnApiPortalSession>()
  },

  loginApple(payload: SpnApiAppleLoginRequest) {
    return apiClient.post(`${AUTH_BASE_PATH}/apple`, { json: payload }).json<SpnApiPortalSession>()
  },

  refresh(payload: SpnApiRefreshRequest) {
    return apiClient.post(`${AUTH_BASE_PATH}/refresh`, { json: payload }).json<SpnApiPortalTokenPair>()
  },

  async logout(payload: SpnApiRefreshRequest) {
    await apiClient.post(`${AUTH_BASE_PATH}/logout`, { json: payload })
  },

  getMe() {
    return apiClient.get(`${AUTH_BASE_PATH}/me`).json<SpnApiProfile>()
  },
}
