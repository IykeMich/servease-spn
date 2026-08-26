import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { authApi } from "@/lib/api/auth-api"
import { tokenStorage } from "@/lib/auth/token-storage"
import { DomainError, toErrorMessage } from "@/lib/api/errors"
import { authKeys } from "@/queries/keys"
import { useAppleLoginMutation, useGoogleLoginMutation, useLoginMutation, useLogoutMutation, useMeQuery } from "@/queries/auth-queries"
import { useRegisterProviderMutation } from "@/queries/profile-queries"
import type {
  SpnApiAppleLoginRequest,
  SpnApiGoogleLoginRequest,
  SpnApiPasswordLoginRequest,
  SpnApiPortalUser,
  SpnApiProfile,
} from "@/type/spn-api"

interface AuthContextValue {
  user: SpnApiPortalUser | null
  profile: SpnApiProfile | null
  isAuthenticated: boolean
  isBootstrapping: boolean
  isLoginPending: boolean
  loginErrorMessage: string | null
  login: (payload: SpnApiPasswordLoginRequest) => Promise<void>
  loginWithGoogle: (payload: SpnApiGoogleLoginRequest) => Promise<void>
  loginWithApple: (payload: SpnApiAppleLoginRequest) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isBootstrapping, setIsBootstrapping] = useState(() => Boolean(tokenStorage.getRefreshToken()))
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<SpnApiPortalUser | null>(() => tokenStorage.getUser())

  const queryClient = useQueryClient()
  const loginMutation = useLoginMutation()
  const googleLoginMutation = useGoogleLoginMutation()
  const appleLoginMutation = useAppleLoginMutation()
  const logoutMutation = useLogoutMutation()
  const registerMutation = useRegisterProviderMutation()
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
        setUser(tokenStorage.getUser())
        setIsAuthenticated(true)
      })
      .catch(() => {
        tokenStorage.clear()
      })
      .finally(() => {
        setIsBootstrapping(false)
      })
  }, [])

  // The refresh flow above only restores tokens, not the SPN profile, so a
  // returning provider who was never enrolled (profile 404s) is silently
  // enrolled here rather than being stuck on an errored dashboard.
  useEffect(() => {
    if (meQuery.error instanceof DomainError && meQuery.error.code === "not_found" && !registerMutation.isPending) {
      registerMutation.mutateAsync(undefined).then(() => {
        queryClient.invalidateQueries({ queryKey: authKeys.me })
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meQuery.error])

  const login = async (payload: SpnApiPasswordLoginRequest) => {
    await loginMutation.mutateAsync(payload)
    setUser(tokenStorage.getUser())
    setIsAuthenticated(true)
  }

  const loginWithGoogle = async (payload: SpnApiGoogleLoginRequest) => {
    await googleLoginMutation.mutateAsync(payload)
    setUser(tokenStorage.getUser())
    setIsAuthenticated(true)
  }

  const loginWithApple = async (payload: SpnApiAppleLoginRequest) => {
    await appleLoginMutation.mutateAsync(payload)
    setUser(tokenStorage.getUser())
    setIsAuthenticated(true)
  }

  const logout = async () => {
    await logoutMutation.mutateAsync()
    setUser(null)
    setIsAuthenticated(false)
  }

  const loginError = loginMutation.error ?? googleLoginMutation.error ?? appleLoginMutation.error

  const value: AuthContextValue = {
    user,
    profile: meQuery.data ?? null,
    isAuthenticated,
    isBootstrapping,
    isLoginPending: loginMutation.isPending || googleLoginMutation.isPending || appleLoginMutation.isPending,
    loginErrorMessage: loginError ? toErrorMessage(loginError) : null,
    login,
    loginWithGoogle,
    loginWithApple,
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
