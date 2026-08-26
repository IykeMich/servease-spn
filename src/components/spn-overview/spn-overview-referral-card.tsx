import { ChevronRight, Diamond } from "lucide-react"
import { cn } from "@/lib/utils"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { SpnOverviewErrorState } from "@/components/spn-overview/spn-overview-error-state"
import type { SpnOverviewStatus, SpnReferralProgress } from "@/components/spn-overview/spn-overview-mocks"

interface SpnOverviewReferralCardProps {
  status: SpnOverviewStatus
  referralProgress: SpnReferralProgress
}

export function SpnOverviewReferralCard({ status, referralProgress }: SpnOverviewReferralCardProps) {
  const isLoading = status === "loading"
  const isEmpty = status === "empty"
  const isError = status === "error"

  return (
    <SpnCard className="p-5 sm:p-6 w-full max-w-[488px]">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-spn-ink">Referral Program</h3>
        <ChevronRight className="size-6 text-spn-ink" strokeWidth={1.5} />
      </div>

      {isError ? (
        <SpnOverviewErrorState className="min-h-30" message="Couldn't load your referral progress." />
      ) : (
        <>
          {isLoading ? (
            <div className="mt-8 flex flex-col gap-2">
              <div className="h-5 w-40 animate-pulse rounded bg-black/10" />
              <div className="h-4 w-56 animate-pulse rounded bg-black/10" />
            </div>
          ) : (
            <div className="mt-8">
              <p className="text-base font-bold text-spn-ink">
                {isEmpty ? 0 : referralProgress.referralsMade} Referrals Made
              </p>
              <p className="mt-2 text-sm text-spn-ink">
                {isEmpty ? "Invite providers to unlock your first reward" : referralProgress.nextRewardCopy}
              </p>
            </div>
          )}

          <div className="mt-8 flex gap-4 sm:gap-6">
            {referralProgress.milestones.map((milestone) => {
              const achieved = !isEmpty && !isLoading && milestone.achieved

              return (
                <div key={milestone.threshold} className="flex-1">
                  <div
                    className={cn(
                      "h-2.75 rounded-full",
                      isLoading ? "animate-pulse bg-black/10" : achieved ? "bg-spn-green" : "bg-spn-green/30",
                    )}
                  />
                  <div className="mt-2 flex items-center gap-1">
                    {milestone.threshold === 50 && <Diamond className="size-3 text-spn-ink/60" strokeWidth={1.5} />}
                    <span className="text-xs font-semibold text-spn-ink/60">{milestone.threshold}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </SpnCard>
  )
}
