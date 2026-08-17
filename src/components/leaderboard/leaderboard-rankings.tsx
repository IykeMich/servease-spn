import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { LeaderboardTableRow, leaderboardTableGridColumns } from "@/components/leaderboard/leaderboard-table-row"
import { LeaderboardListRow } from "@/components/leaderboard/leaderboard-list-row"
import { LeaderboardCurrentUserRow } from "@/components/leaderboard/leaderboard-current-user-row"
import type { LeaderboardCurrentUser, LeaderboardRow } from "@/components/leaderboard/leaderboard-mocks"

interface LeaderboardRankingsProps {
  rows: LeaderboardRow[]
  currentUser: LeaderboardCurrentUser
}

export function LeaderboardRankings({ rows, currentUser }: LeaderboardRankingsProps) {
  return (
    <>
      <SpnCard className="hidden overflow-hidden lg:block">
        <div className={`grid ${leaderboardTableGridColumns} gap-3 px-8 py-3.5 text-xs font-bold uppercase text-spn-ink/40`}>
          <span>Rank</span>
          <span>Provider Name</span>
          <span>Trade</span>
          <span className="text-right">Jobs</span>
        </div>
        <div className="spn-scrollbar max-h-107 overflow-y-auto border-t border-black/20">
          {rows.map((row) => (
            <LeaderboardTableRow key={row.rank} row={row} />
          ))}
        </div>
        <LeaderboardCurrentUserRow currentUser={currentUser} variant="desktop" />
      </SpnCard>

      <div className="flex flex-col gap-2 lg:hidden">
        {rows.map((row) => (
          <LeaderboardListRow key={row.rank} row={row} />
        ))}
        <LeaderboardCurrentUserRow currentUser={currentUser} variant="mobile" />
      </div>
    </>
  )
}
