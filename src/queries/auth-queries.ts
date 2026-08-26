import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { authApi } from "@/lib/api/auth-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { tokenStorage } from "@/lib/auth/token-storage"
import { authKeys } from "@/queries/keys"
import type {
  SpnApiAppleLoginRequest,
  SpnApiGoogleLoginRequest,
  SpnApiPasswordLoginRequest,
  SpnApiPortalSession,
} from "@/type/spn-api"

const login = withDomainError(authApi.login)
const loginGoogle = withDomainError(authApi.loginGoogle)
const loginApple = withDomainError(authApi.loginApple)
const getMe = withDomainError(authApi.getMe)
const logout = withDomainError(authApi.logout)

function persistSession(queryClient: ReturnType<typeof useQueryClient>, session: SpnApiPortalSession) {
  tokenStorage.setTokens(session.accessToken, session.refreshToken)
  tokenStorage.setUser(session.user)
  queryClient.setQueryData(authKeys.me, session.profile)
}

export function useLoginMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: SpnApiPasswordLoginRequest) => login(payload),
    onSuccess: (session) => persistSession(queryClient, session),
  })
}

export function useGoogleLoginMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: SpnApiGoogleLoginRequest) => loginGoogle(payload),
    onSuccess: (session) => persistSession(queryClient, session),
  })
}

export function useAppleLoginMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: SpnApiAppleLoginRequest) => loginApple(payload),
    onSuccess: (session) => persistSession(queryClient, session),
  })
}

export function useMeQuery(enabled: boolean) {
  return useQuery({
    queryKey: authKeys.me,
    queryFn: getMe,
    enabled,
    retry: false,
  })
}

export function useLogoutMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => {
      const refreshToken = tokenStorage.getRefreshToken()
      if (!refreshToken) {
        return Promise.resolve()
      }
      return logout({ refreshToken })
    },
    onSettled: () => {
      tokenStorage.clear()
      queryClient.removeQueries({ queryKey: authKeys.me })
    },
  })
}
