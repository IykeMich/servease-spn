import { getInitials } from "@/lib/spn-format"
import type { SpnApiCurrentLeaderboardProvider, SpnApiLeaderboardEntry } from "@/type/spn-api"
import type { LeaderboardCurrentUser, LeaderboardPodiumEntry, LeaderboardRow } from "@/components/leaderboard/leaderboard-mocks"

const podiumAccentColors: Record<1 | 2 | 3, string> = {
  1: "#ffbb4c",
  2: "var(--color-spn-bronze)",
  3: "var(--color-spn-silver)",
}

// The API returns avatarUrl: null for providers with no uploaded photo, so
// the podium falls back to an initials avatar in the same accent color.
function initialsAvatarDataUri(initials: string, backgroundColor: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="48" fill="${backgroundColor}"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="34" font-weight="700" fill="#ffffff">${initials}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export function toLeaderboardPodium(entries: SpnApiLeaderboardEntry[]): LeaderboardPodiumEntry[] {
  return entries
    .filter((entry): entry is SpnApiLeaderboardEntry & { rank: 1 | 2 | 3 } => entry.rank === 1 || entry.rank === 2 || entry.rank === 3)
    .map((entry) => {
      const position = entry.rank
      return {
        position,
        avatarUrl: entry.avatarUrl ?? initialsAvatarDataUri(getInitials(entry.name), podiumAccentColors[position]),
        name: entry.name,
        trade: entry.trade,
        jobsLabel: `${entry.jobsCompleted} Jobs`,
        accentColor: podiumAccentColors[position],
        rankLabel: position === 1 ? "#No 1 on board" : undefined,
      }
    })
}

export function toLeaderboardRows(entries: SpnApiLeaderboardEntry[]): LeaderboardRow[] {
  return entries
    .filter((entry): entry is SpnApiLeaderboardEntry & { rank: number } => entry.rank !== null && entry.rank > 3)
    .map((entry) => ({
      rank: entry.rank,
      initials: getInitials(entry.name),
      name: entry.name,
      trade: entry.trade,
      jobsLabel: `${entry.jobsCompleted} Jobs`,
    }))
}

export function toLeaderboardCurrentUser(currentProvider: SpnApiCurrentLeaderboardProvider): LeaderboardCurrentUser {
  if (!currentProvider.eligible) {
    return {
      initials: getInitials(currentProvider.name),
      name: `${currentProvider.name} (You)`,
      emptyMessage: currentProvider.message ?? "Complete your first job this month to appear on the leaderboard.",
    }
  }

  return {
    rank: currentProvider.rank ?? undefined,
    initials: getInitials(currentProvider.name),
    name: `${currentProvider.name} (You)`,
    trade: currentProvider.trade,
    jobsLabel: `${currentProvider.jobsCompleted} Jobs`,
  }
}
