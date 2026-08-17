import ky, { HTTPError, type KyInstance } from "ky"
import { tokenStorage } from "@/lib/auth/token-storage"
import { DomainError } from "@/lib/api/errors"
import type { SpnApiErrorResponse, SpnApiPortalTokenPair } from "@/type/spn-api"

const AUTH_REFRESH_ENDPOINT = "api/v1/spn/auth/refresh"

// Endpoints that must never carry a stale Authorization header or trigger
// the 401 -> refresh -> retry loop (they're either public or *are* the
// refresh call itself).
const UNAUTHENTICATED_ENDPOINTS = [
  "api/v1/spn/auth/login",
  "api/v1/spn/auth/google",
  "api/v1/spn/auth/apple",
  AUTH_REFRESH_ENDPOINT,
  "api/v1/spn/auth/logout",
]

function isUnauthenticatedRequest(request: Request): boolean {
  return UNAUTHENTICATED_ENDPOINTS.some((endpoint) => request.url.includes(endpoint))
}

// Dedupes concurrent 401s into a single in-flight refresh call so a burst
// of parallel requests doesn't fire the refresh endpoint multiple times.
let refreshPromise: Promise<string> | null = null

async function refreshAccessToken(): Promise<string> {
  const refreshToken = tokenStorage.getRefreshToken()
  if (!refreshToken) {
    throw new DomainError("Your session has expired. Please sign in again.", "unauthorized")
  }

  if (!refreshPromise) {
    refreshPromise = ky
      .post(AUTH_REFRESH_ENDPOINT, {
        baseUrl: import.meta.env.VITE_API_BASE_URL,
        json: { refreshToken },
      })
      .json<SpnApiPortalTokenPair>()
      .then((tokenPair) => {
        tokenStorage.setTokens(tokenPair.accessToken, tokenPair.refreshToken)
        return tokenPair.accessToken
      })
      .finally(() => {
        refreshPromise = null
      })
  }

  return refreshPromise
}

export const apiClient: KyInstance = ky.create({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  hooks: {
    beforeRequest: [
      ({ request }) => {
        if (isUnauthenticatedRequest(request)) {
          return
        }

        const accessToken = tokenStorage.getAccessToken()
        if (accessToken) {
          request.headers.set("Authorization", `Bearer ${accessToken}`)
        }
      },
    ],
    afterResponse: [
      async ({ request, options, response }) => {
        if (response.status !== 401 || isUnauthenticatedRequest(request)) {
          return response
        }

        try {
          // Reusing `request` for the retry is only safe because the
          // authenticated endpoints today (getMe, getOverview) are GET
          // requests with no body to re-consume. A future authenticated
          // POST/PUT would need `request.clone()` taken before the first
          // fetch to survive this retry.
          const accessToken = await refreshAccessToken()
          request.headers.set("Authorization", `Bearer ${accessToken}`)
          return ky(request, options)
        } catch {
          tokenStorage.clear()
          return response
        }
      },
    ],
  },
})

const GENERIC_NETWORK_MESSAGE = "Couldn't reach the server. Check your connection and try again."

// Reads the server's error envelope from HTTPError#data (ky pre-parses and
// consumes the response body when building the error — calling
// error.response.json() again throws silently and masks the real message).
export async function toDomainError(error: unknown): Promise<DomainError> {
  if (error instanceof HTTPError) {
    const body = error.data as SpnApiErrorResponse | undefined
    if (body?.error?.message) {
      return new DomainError(body.error.message, body.error.code)
    }
    return new DomainError(GENERIC_NETWORK_MESSAGE, "internal_error")
  }

  return new DomainError(GENERIC_NETWORK_MESSAGE, "network_error")
}
