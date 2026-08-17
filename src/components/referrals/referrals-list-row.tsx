import { referralAvatarBgClassName, ReferralsStatusBadge } from "@/components/referrals/referrals-status-badge"
import type { ReferralItem } from "@/components/referrals/referrals-mocks"

interface ReferralsListRowProps {
  referral: ReferralItem
}

export function ReferralsListRow({ referral }: ReferralsListRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-[0_5px_18px_rgba(0,0,0,0.1)]">
      <div
        className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white ${referralAvatarBgClassName[referral.status]}`}
      >
        {referral.initials}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-bold text-spn-ink">{referral.name}</span>
        <span className="truncate text-xs text-spn-ink/70">{referral.jobsLabel}</span>
      </div>

      <ReferralsStatusBadge status={referral.status} className="shrink-0" />
    </div>
  )
}
