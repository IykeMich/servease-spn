import { referralAvatarBgClassName, ReferralsStatusBadge } from "@/components/referrals/referrals-status-badge"
import type { ReferralItem } from "@/components/referrals/referrals-mocks"

export const referralsTableGridColumns = "grid-cols-[minmax(0,1fr)_140px_180px_140px]"

interface ReferralsTableRowProps {
  referral: ReferralItem
}

export function ReferralsTableRow({ referral }: ReferralsTableRowProps) {
  return (
    <div className={`grid ${referralsTableGridColumns} items-center gap-3 border-b border-black/10 px-6 py-3 last:border-b-0`}>
      <div className="flex min-w-0 items-center gap-2.5">
        <div
          className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${referralAvatarBgClassName[referral.status]}`}
        >
          {referral.initials}
        </div>
        <span className="truncate text-sm font-bold text-spn-ink">{referral.name}</span>
      </div>

      <span className="truncate text-sm text-spn-ink">{referral.dateLabel}</span>
      <span className="text-sm text-spn-ink">{referral.jobsLabel}</span>

      <ReferralsStatusBadge status={referral.status} />
    </div>
  )
}
