import type { LeaderboardRow } from "@/components/leaderboard/leaderboard-mocks"

export const leaderboardTableGridColumns = "grid-cols-[56px_minmax(0,1fr)_160px_80px]"

interface LeaderboardTableRowProps {
  row: LeaderboardRow
}

export function LeaderboardTableRow({ row }: LeaderboardTableRowProps) {
  return (
    <div className={`grid ${leaderboardTableGridColumns} items-center gap-3 border-b border-black/10 px-8 py-3.5 last:border-b-0`}>
      <span className="text-sm text-spn-ink">{row.rank}</span>

      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex size-6.25 shrink-0 items-center justify-center rounded-full bg-spn-green/30 text-xs font-bold text-white">
          {row.initials}
        </div>
        <span className="truncate text-sm font-bold text-spn-ink">{row.name}</span>
      </div>

      <span className="truncate text-sm text-spn-ink">{row.trade}</span>

      <span className="text-right text-sm font-extrabold text-spn-green">{row.jobsLabel}</span>
    </div>
  )
}
