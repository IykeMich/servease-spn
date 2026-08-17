import { Award } from "lucide-react"

interface BadgesSummaryPillProps {
  achievedCount: number
  totalCount: number
}

export function BadgesSummaryPill({ achievedCount, totalCount }: BadgesSummaryPillProps) {
  return (
    <div className="flex w-fit items-center gap-2 rounded-2xl bg-spn-green/10 px-6 py-4">
      <Award className="size-6.5 text-spn-green" strokeWidth={1.75} />
      <span className="text-base font-bold text-spn-green">
        {achievedCount} / {totalCount} Badges
      </span>
    </div>
  )
}
