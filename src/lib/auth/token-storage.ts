import type { SpnApiPortalUser } from "@/type/spn-api"

const REFRESH_TOKEN_STORAGE_KEY = "spn.refreshToken"
const USER_STORAGE_KEY = "spn.user"

// Access token lives in memory only (never persisted) to shrink the XSS
// exposure window; the refresh token persists so a page reload can
// silently re-authenticate instead of forcing a fresh login. The portal
// user (name/email) is persisted too since the refresh endpoint only
// returns a token pair, not the user profile, so it needs to survive a
// reload without another round trip.
let inMemoryAccessToken: string | null = null

export const tokenStorage = {
  getAccessToken(): string | null {
    return inMemoryAccessToken
  },

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY)
  },

  setTokens(accessToken: string, refreshToken: string): void {
    inMemoryAccessToken = accessToken
    localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, refreshToken)
  },

  setAccessToken(accessToken: string): void {
    inMemoryAccessToken = accessToken
  },

  getUser(): SpnApiPortalUser | null {
    const raw = localStorage.getItem(USER_STORAGE_KEY)
    if (!raw) {
      return null
    }
    try {
      return JSON.parse(raw) as SpnApiPortalUser
    } catch {
      return null
    }
  },

  setUser(user: SpnApiPortalUser): void {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
  },

  clear(): void {
    inMemoryAccessToken = null
    localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
    localStorage.removeItem(USER_STORAGE_KEY)
  },
}
