import { useAuth } from "@/providers/auth-provider"
import { getInitials } from "@/lib/spn-format"
import type { SpnProviderProfile } from "@/components/spn-overview/spn-overview-mocks"

export function useProviderDisplay(): SpnProviderProfile {
  const { user } = useAuth()

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.email || "Provider"

  return {
    fullName,
    role: "Provider",
    initials: getInitials(fullName, user?.email?.charAt(0).toUpperCase() ?? "P"),
  }
}
