import type { LeaderboardRow } from "@/components/leaderboard/leaderboard-mocks"

interface LeaderboardListRowProps {
  row: LeaderboardRow
}

export function LeaderboardListRow({ row }: LeaderboardListRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-[0_5px_18px_rgba(0,0,0,0.1)]">
      <span className="w-5 shrink-0 text-sm font-bold text-spn-ink">{row.rank}.</span>

      <div className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-spn-green/30 text-xs font-extrabold text-white">
        {row.initials}
      </div>

      <div className="flex flex-col">
        <span className="text-sm font-bold text-spn-ink">{row.name}</span>
        <span className="text-sm text-spn-ink">{row.trade}</span>
      </div>

      <span className="ml-auto text-sm font-extrabold text-spn-green">{row.jobsLabel}</span>
    </div>
  )
}
