import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { SpnProgressBar } from "@/components/spn-overview/spn-overview-progress-bar"
import type { MilestoneThreshold } from "@/components/milestones/milestones-mocks"

interface MilestonesUpNextCardProps {
  threshold: MilestoneThreshold
}

export function MilestonesUpNextCard({ threshold }: MilestonesUpNextCardProps) {
  return (
    <SpnCard className="p-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-spn-ink/50">Up Next</span>
        <span className="text-lg font-extrabold text-spn-green">{threshold.rewardAmount}</span>
      </div>
      <p className="mt-3 text-xl font-bold text-spn-ink">{threshold.title}</p>
      <p className="mt-1 text-sm text-spn-ink/70">{threshold.subtitle}</p>
      <div className="mt-4">
        <SpnProgressBar percent={threshold.progressPercent ?? 0} />
      </div>
      <div className="mt-2 flex items-center justify-between text-sm font-medium text-spn-ink/60">
        <span>{threshold.currentProgressLabel}</span>
        <span>{threshold.remainingLabel}</span>
      </div>
    </SpnCard>
  )
}
