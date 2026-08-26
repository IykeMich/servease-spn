import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { profileApi } from "@/lib/api/profile-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { authKeys, profileKeys } from "@/queries/keys"
import type { SpnApiRegisterRequest } from "@/type/spn-api"

const registerProvider = withDomainError(profileApi.register)
const getProfile = withDomainError(profileApi.getProfile)

export function useRegisterProviderMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload?: SpnApiRegisterRequest) => registerProvider(payload),
    onSuccess: (profile) => {
      queryClient.setQueryData(authKeys.me, profile)
    },
  })
}

export function useProviderProfileQuery(providerId: string | undefined) {
  return useQuery({
    queryKey: profileKeys.byId(providerId ?? ""),
    queryFn: () => getProfile(providerId as string),
    enabled: Boolean(providerId),
  })
}
