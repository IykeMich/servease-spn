import { cn } from "@/lib/utils"
import { leaderboardTableGridColumns } from "@/components/leaderboard/leaderboard-table-row"
import type { LeaderboardCurrentUser } from "@/components/leaderboard/leaderboard-mocks"

interface LeaderboardCurrentUserRowProps {
  currentUser: LeaderboardCurrentUser
  variant: "desktop" | "mobile"
}

export function LeaderboardCurrentUserRow({ currentUser, variant }: LeaderboardCurrentUserRowProps) {
  const { rank, initials, name, trade, jobsLabel, emptyMessage } = currentUser
  const isDesktop = variant === "desktop"

  if (isDesktop) {
    return (
      <div className={`grid ${leaderboardTableGridColumns} items-center gap-3 bg-spn-green/50 px-8 py-4 text-white`}>
        <span className="text-sm font-bold">{rank ?? "_"}</span>

        <div className="flex items-center gap-2.5">
          <div className="flex size-6.25 shrink-0 items-center justify-center rounded-full bg-white text-xs font-extrabold text-spn-green">
            {initials}
          </div>
          <span className="text-sm font-bold">{name}</span>
        </div>

        {emptyMessage ? (
          <span className="col-span-2 text-sm">{emptyMessage}</span>
        ) : (
          <>
            <span className="text-sm">{trade}</span>
            <span className="text-right text-sm font-extrabold">{jobsLabel}</span>
          </>
        )}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 rounded-2xl bg-spn-green/50 px-4 py-4 text-white shadow-[0_5px_18px_rgba(0,0,0,0.1)]">
      <span className="w-5 shrink-0 text-sm font-bold">{rank ?? "_"}</span>

      <div className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-extrabold text-spn-green">
        {initials}
      </div>

      <span className={cn("text-sm font-bold", emptyMessage && "shrink-0")}>{name}</span>

      {emptyMessage ? (
        <span className="ml-auto max-w-52 text-right text-sm">{emptyMessage}</span>
      ) : (
        <span className="ml-auto text-sm font-extrabold">{jobsLabel}</span>
      )}
    </div>
  )
}
