import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { authApi } from "@/lib/api/auth-api"
import { tokenStorage } from "@/lib/auth/token-storage"
import { toErrorMessage } from "@/lib/api/errors"
import { useLoginMutation, useLogoutMutation, useMeQuery } from "@/queries/auth-queries"
import type { SpnApiPasswordLoginRequest, SpnApiProfile } from "@/type/spn-api"

interface AuthContextValue {
  profile: SpnApiProfile | null
  isAuthenticated: boolean
  isBootstrapping: boolean
  isLoginPending: boolean
  loginErrorMessage: string | null
  login: (payload: SpnApiPasswordLoginRequest) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isBootstrapping, setIsBootstrapping] = useState(() => Boolean(tokenStorage.getRefreshToken()))
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const loginMutation = useLoginMutation()
  const logoutMutation = useLogoutMutation()
  const meQuery = useMeQuery(isAuthenticated)

  // Silently restore a session on page load using the persisted refresh
  // token, so a reload doesn't force the user back to /login.
  useEffect(() => {
    const refreshToken = tokenStorage.getRefreshToken()
    if (!refreshToken) {
      return
    }

    authApi
      .refresh({ refreshToken })
      .then((tokenPair) => {
        tokenStorage.setTokens(tokenPair.accessToken, tokenPair.refreshToken)
        setIsAuthenticated(true)
      })
      .catch(() => {
        tokenStorage.clear()
      })
      .finally(() => {
        setIsBootstrapping(false)
      })
  }, [])

  const login = async (payload: SpnApiPasswordLoginRequest) => {
    await loginMutation.mutateAsync(payload)
    setIsAuthenticated(true)
  }

  const logout = async () => {
    await logoutMutation.mutateAsync()
    setIsAuthenticated(false)
  }

  const value: AuthContextValue = {
    profile: meQuery.data ?? null,
    isAuthenticated,
    isBootstrapping,
    isLoginPending: loginMutation.isPending,
    loginErrorMessage: loginMutation.error ? toErrorMessage(loginMutation.error) : null,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
