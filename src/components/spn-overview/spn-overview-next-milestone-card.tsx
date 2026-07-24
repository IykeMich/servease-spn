import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { SpnProgressBar } from "@/components/spn-overview/spn-overview-progress-bar"
import { SpnOverviewErrorState } from "@/components/spn-overview/spn-overview-error-state"
import type { SpnNextMilestone, SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"

interface SpnOverviewNextMilestoneCardProps {
  status: SpnOverviewStatus
  nextMilestone: SpnNextMilestone
}

export function SpnOverviewNextMilestoneCard({ status, nextMilestone }: SpnOverviewNextMilestoneCardProps) {
  const isLoading = status === "loading"
  const isEmpty = status === "empty"
  const isError = status === "error"

  return (
    <SpnCard className="p-5 w-full max-w-[488px]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-extrabold text-spn-ink">Next Milestone</span>
        {!isLoading && !isError && (
          <span className="text-lg font-extrabold text-spn-green">{nextMilestone.rewardAmount}</span>
        )}
      </div>

      {isError ? (
        <SpnOverviewErrorState className="min-h-30" message="Couldn't load your next milestone." />
      ) : (
        <>
          {isLoading ? (
            <div className="mt-4 h-3.5 w-32 animate-pulse rounded bg-black/10" />
          ) : (
            <p className="mt-4 text-sm font-semibold text-spn-ink">
              {isEmpty ? "0 Jobs Completed" : nextMilestone.jobsCompletedCopy}
            </p>
          )}

          <div className="mt-5">
            <SpnProgressBar percent={isLoading || isEmpty ? 0 : nextMilestone.progressPercent} />
          </div>

          {!isLoading && (
            <p className="mt-4 text-sm text-spn-ink">
              {isEmpty ? "Complete your first job to start earning milestones." : nextMilestone.jobsRemainingCopy}
            </p>
          )}
        </>
      )}
    </SpnCard>
  )
}
