import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { authApi } from "@/lib/api/auth-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { tokenStorage } from "@/lib/auth/token-storage"
import { authKeys } from "@/queries/keys"
import type { SpnApiPasswordLoginRequest } from "@/type/spn-api"

const login = withDomainError(authApi.login)
const getMe = withDomainError(authApi.getMe)
const logout = withDomainError(authApi.logout)

export function useLoginMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: SpnApiPasswordLoginRequest) => login(payload),
    onSuccess: (session) => {
      tokenStorage.setTokens(session.accessToken, session.refreshToken)
      queryClient.setQueryData(authKeys.me, session.profile)
    },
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
