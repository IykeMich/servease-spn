import { useMutation, useQuery } from "@tanstack/react-query"
import { referralsApi } from "@/lib/api/referrals-api"
import { withDomainError } from "@/lib/api/with-domain-error"
import { referralsKeys } from "@/queries/keys"

const getMyReferrals = withDomainError(referralsApi.getMyReferrals)
const generateReferralCode = withDomainError(referralsApi.generateReferralCode)

export function useReferralsQuery() {
  return useQuery({
    queryKey: referralsKeys.portal,
    queryFn: getMyReferrals,
  })
}

export function useGenerateReferralCodeMutation() {
  return useMutation({
    mutationFn: () => generateReferralCode(),
  })
}
