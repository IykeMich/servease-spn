import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { ReferralsTableRow, referralsTableGridColumns } from "@/components/referrals/referrals-table-row"
import { ReferralsListRow } from "@/components/referrals/referrals-list-row"
import type { ReferralItem } from "@/components/referrals/referrals-mocks"

interface ReferralsListProps {
  referrals: ReferralItem[]
}

export function ReferralsList({ referrals }: ReferralsListProps) {
  const isEmpty = referrals.length === 0

  return (
    <SpnCard className="p-6">
      <h2 className="text-base font-bold text-spn-ink">Your Referrals</h2>

      {isEmpty ? (
        <div className="mt-3">
          <p className="text-sm font-semibold text-spn-ink">You have not referred anyone yet</p>
          <p className="mt-1 text-sm leading-relaxed text-spn-ink/70">
            Share your code above — you&apos;ll earn <span className="font-semibold">₦10,000</span> once 5 referrals
            complete a job.
          </p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto lg:block">
            <div
              className={`grid ${referralsTableGridColumns} min-w-155 gap-3 px-6 py-3 text-xs font-bold uppercase text-spn-ink/40`}
            >
              <span>Provider</span>
              <span>Date</span>
              <span>Jobs</span>
              <span>Status</span>
            </div>
            <div className="spn-scrollbar max-h-96 min-w-155 overflow-y-auto border-t border-black/20">
              {referrals.map((referral) => (
                <ReferralsTableRow key={referral.id} referral={referral} />
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 lg:hidden">
            {referrals.map((referral) => (
              <ReferralsListRow key={referral.id} referral={referral} />
            ))}
          </div>
        </>
      )}
    </SpnCard>
  )
}
