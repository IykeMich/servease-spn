import { Target } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"

interface MilestonesStatsRowProps {
  achievedCount: number
  totalCount: number
  totalEarningsLabel: string
  earningsIcon: LucideIcon
}

export function MilestonesStatsRow({
  achievedCount,
  totalCount,
  totalEarningsLabel,
  earningsIcon: EarningsIcon,
}: MilestonesStatsRowProps) {
  return (
    <div className="flex gap-4">
      <SpnCard className="flex-1 p-6">
        <Target className="size-6 text-spn-green" strokeWidth={1.75} />
        <p className="mt-6 text-2xl font-black text-spn-ink">
          {achievedCount} / {totalCount}
        </p>
        <p className="mt-1 text-sm font-semibold text-spn-ink/60">Milestone Achieved</p>
      </SpnCard>

      <SpnCard className="flex-1 p-6">
        <div className="flex size-8 items-center justify-center rounded-md bg-spn-green-dark">
          <EarningsIcon className="size-4 text-white" strokeWidth={1.75} />
        </div>
        <p className="mt-6 text-2xl font-black text-spn-ink">{totalEarningsLabel}</p>
        <p className="mt-1 text-sm font-semibold text-spn-ink/60">Milestone Earnings</p>
      </SpnCard>
    </div>
  )
}
