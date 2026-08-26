import { capitalizeTier } from "@/lib/spn-format"
import type { SpnApiLeaderboardEntry } from "@/type/spn-api"
import type { LeaderboardCurrentUser, LeaderboardPodiumEntry, LeaderboardRow } from "@/components/leaderboard/leaderboard-mocks"

const podiumAccentColors: Record<1 | 2 | 3, string> = {
  1: "#ffbb4c",
  2: "var(--color-spn-bronze)",
  3: "var(--color-spn-silver)",
}

// PBP - pending backend provision: GET /spn/leaderboard's LeaderboardEntry
// schema has no name/avatarUrl/trade for other providers (only rank, tier,
// jobs, earnings, isAmbassador), so every non-self entry is labeled
// generically by tier instead of a real, currently-unavailable identity.
// Swap this out once the backend adds those fields to the response.
function displayNameFor(entry: SpnApiLeaderboardEntry): string {
  return `${capitalizeTier(entry.tier)} Provider`
}

// PBP - pending backend provision: generates a placeholder avatar since the
// API returns no avatarUrl for leaderboard entries; see displayNameFor().
function initialsAvatarDataUri(initials: string, backgroundColor: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="48" fill="${backgroundColor}"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="34" font-weight="700" fill="#ffffff">${initials}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export function toLeaderboardPodium(entries: SpnApiLeaderboardEntry[]): LeaderboardPodiumEntry[] {
  return entries
    .filter((entry): entry is SpnApiLeaderboardEntry & { rank: 1 | 2 | 3 } => entry.rank === 1 || entry.rank === 2 || entry.rank === 3)
    .map((entry) => {
      const position = entry.rank as 1 | 2 | 3
      const initials = capitalizeTier(entry.tier).slice(0, 2).toUpperCase()
      return {
        position,
        avatarUrl: initialsAvatarDataUri(initials, podiumAccentColors[position]),
        name: displayNameFor(entry),
        trade: entry.isAmbassador ? "Ambassador" : capitalizeTier(entry.tier),
        jobsLabel: `${entry.jobsCompleted} Jobs`,
        accentColor: podiumAccentColors[position],
        rankLabel: position === 1 ? "#No 1 on board" : undefined,
      }
    })
}

export function toLeaderboardRows(entries: SpnApiLeaderboardEntry[]): LeaderboardRow[] {
  return entries
    .filter((entry) => entry.rank > 3)
    .map((entry) => ({
      rank: entry.rank,
      initials: capitalizeTier(entry.tier).slice(0, 2).toUpperCase(),
      name: displayNameFor(entry),
      trade: entry.isAmbassador ? "Ambassador" : capitalizeTier(entry.tier),
      jobsLabel: `${entry.jobsCompleted} Jobs`,
    }))
}

export function toLeaderboardCurrentUser(
  entries: SpnApiLeaderboardEntry[],
  currentUserId: string | undefined,
  currentUserName: string,
  currentUserInitials: string,
): LeaderboardCurrentUser {
  const ownEntry = entries.find((entry) => entry.userId === currentUserId)

  if (!ownEntry) {
    return {
      initials: currentUserInitials,
      name: `${currentUserName} (You)`,
      emptyMessage: "Complete your first job to appear on the leaderboard",
    }
  }

  return {
    rank: ownEntry.rank,
    initials: currentUserInitials,
    name: `${currentUserName} (You)`,
    trade: capitalizeTier(ownEntry.tier),
    jobsLabel: `${ownEntry.jobsCompleted} Jobs`,
  }
}
