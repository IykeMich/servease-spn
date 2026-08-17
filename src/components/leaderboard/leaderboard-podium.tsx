import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { LeaderboardPodiumCard } from "@/components/leaderboard/leaderboard-podium-card"
import type { LeaderboardPodiumEntry } from "@/components/leaderboard/leaderboard-mocks"

interface LeaderboardPodiumProps {
  entries: LeaderboardPodiumEntry[]
}

export function LeaderboardPodium({ entries }: LeaderboardPodiumProps) {
  const orderedEntries = [...entries].sort((a, b) => {
    const order = { 2: 0, 1: 1, 3: 2 }
    return order[a.position] - order[b.position]
  })

  return (
    <SpnCard className="p-5">
      <p className="text-center text-sm text-spn-ink">Top providers this month, ranked by jobs completed</p>
      <div className="mt-24 flex items-end gap-3">
        {orderedEntries.map((entry) => (
          <LeaderboardPodiumCard key={entry.position} entry={entry} />
        ))}
      </div>
    </SpnCard>
  )
}
