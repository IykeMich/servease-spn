const REFRESH_TOKEN_STORAGE_KEY = "spn.refreshToken"

// Access token lives in memory only (never persisted) to shrink the XSS
// exposure window; the refresh token persists so a page reload can
// silently re-authenticate instead of forcing a fresh login.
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

  clear(): void {
    inMemoryAccessToken = null
    localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
  },
}
