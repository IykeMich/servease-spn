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
    <SpnCard className="p-6 w-full max-w-none md:p-6 md:max-w-[488px]">
      <div className="flex items-center justify-between">
        <span className="text-xl font-extrabold text-spn-ink md:text-lg">Next Milestone</span>
        {!isLoading && !isError && (
          <span className="text-2xl font-extrabold text-spn-green md:text-xl">{nextMilestone.rewardAmount}</span>
        )}
      </div>

      {isError ? (
        <SpnOverviewErrorState className="min-h-30" message="Couldn't load your next milestone." />
      ) : (
        <>
          {isLoading ? (
            <div className="mt-4 h-5 w-40 animate-pulse rounded bg-black/10 md:h-3.5 md:w-32" />
          ) : (
            <p className="mt-4 text-lg font-semibold text-spn-ink md:text-sm">
              {isEmpty ? "0 Jobs Completed" : nextMilestone.jobsCompletedCopy}
            </p>
          )}

          <div className="mt-4 md:mt-5">
            <SpnProgressBar percent={isLoading || isEmpty ? 0 : nextMilestone.progressPercent} heightClassName="h-3" />
          </div>

          {!isLoading && (
            <p className="mt-4 text-base font-medium text-spn-ink md:text-sm">
              {isEmpty ? "Complete your first job to start earning milestones." : nextMilestone.jobsRemainingCopy}
            </p>
          )}
        </>
      )}
    </SpnCard>
  )
}
