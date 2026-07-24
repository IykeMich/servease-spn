import type { LucideIcon } from "lucide-react"
import { MilestonesStatsRow } from "@/components/milestones/milestones-stats-row"
import { MilestonesUpNextCard } from "@/components/milestones/milestones-up-next-card"
import { MilestonesThresholdRow } from "@/components/milestones/milestones-threshold-row"
import { MilestonesEmptyBanner } from "@/components/milestones/milestones-empty-banner"
import type { MilestoneCategoryData, MilestoneEmptyBanner } from "@/components/milestones/milestones-mocks"

interface MilestonesTabContentProps {
  categoryData: MilestoneCategoryData
  earningsIcon: LucideIcon
  emptyBanner?: MilestoneEmptyBanner
}

export function MilestonesTabContent({ categoryData, earningsIcon, emptyBanner }: MilestonesTabContentProps) {
  return (
    <div className="mt-6 flex flex-col gap-4">
      {emptyBanner && <MilestonesEmptyBanner title={emptyBanner.title} description={emptyBanner.description} />}

      <MilestonesStatsRow
        achievedCount={categoryData.achievedCount}
        totalCount={categoryData.totalCount}
        totalEarningsLabel={categoryData.totalEarningsLabel}
        earningsIcon={earningsIcon}
      />

      {categoryData.thresholds.map((threshold) =>
        threshold.status === "upNext" ? (
          <MilestonesUpNextCard key={threshold.id} threshold={threshold} />
        ) : (
          <MilestonesThresholdRow key={threshold.id} threshold={threshold} />
        ),
      )}
    </div>
  )
}
