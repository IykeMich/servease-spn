import { Award, Crown } from "lucide-react"
import { cn } from "@/lib/utils"
import type { LeaderboardPodiumEntry } from "@/components/leaderboard/leaderboard-mocks"

interface LeaderboardPodiumCardProps {
  entry: LeaderboardPodiumEntry
}

export function LeaderboardPodiumCard({ entry }: LeaderboardPodiumCardProps) {
  const { position, avatarUrl, name, trade, jobsLabel, accentColor, rankLabel } = entry
  const isTop = position === 1

  return (
    <div
      className={cn(
        "relative flex flex-1 flex-col items-center gap-1.5 rounded-2xl bg-spn-green/10 px-2 pb-4 pt-8",
        isTop && "-mt-6 pb-6 pt-10",
      )}
    >
      <div className="absolute -top-6.5 left-1/2 size-13 -translate-x-1/2 overflow-hidden rounded-full border-2 border-spn-green bg-white p-0.5 shadow-sm">
        <img src={avatarUrl} alt={name} className="size-full rounded-full object-cover" />
      </div>

      <p className="mt-1 text-center text-xs font-bold text-spn-ink">{name}</p>

      {isTop ? (
        <>
          <Crown className="size-4" strokeWidth={1.75} style={{ color: accentColor }} />
          <p className="text-center text-xs font-extrabold text-spn-ink">{rankLabel}</p>
        </>
      ) : (
        <Award className="size-4" strokeWidth={1.75} style={{ color: accentColor }} />
      )}

      <p className="text-xs text-spn-ink/60">{trade}</p>
      <p className="text-xs font-extrabold text-spn-green">{jobsLabel}</p>
    </div>
  )
}
