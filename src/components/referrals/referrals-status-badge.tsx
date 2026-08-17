import { CheckCircle, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ReferralStatus } from "@/components/referrals/referrals-mocks"

const referralStatusTextClassName: Record<ReferralStatus, string> = {
  Rewarded: "text-spn-green",
  Qualifying: "text-spn-gold",
  Pending: "text-spn-ink/50",
}

export const referralAvatarBgClassName: Record<ReferralStatus, string> = {
  Rewarded: "bg-spn-green",
  Qualifying: "bg-spn-green",
  Pending: "bg-spn-ink/40",
}

interface ReferralsStatusBadgeProps {
  status: ReferralStatus
  className?: string
}

export function ReferralsStatusBadge({ status, className }: ReferralsStatusBadgeProps) {
  const Icon = status === "Rewarded" ? CheckCircle : Clock

  return (
    <span className={cn("flex items-center gap-1.5 text-sm font-semibold", referralStatusTextClassName[status], className)}>
      <Icon className="size-4 shrink-0" strokeWidth={status === "Rewarded" ? 2.5 : 2} />
      {status}
    </span>
  )
}
