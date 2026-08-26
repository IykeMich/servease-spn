export interface LeaderboardPodiumEntry {
  position: 1 | 2 | 3
  avatarUrl: string
  name: string
  trade: string
  jobsLabel: string
  accentColor: string
  rankLabel?: string
}

export interface LeaderboardRow {
  rank: number
  initials: string
  name: string
  trade: string
  jobsLabel: string
}

export interface LeaderboardCurrentUser {
  rank?: number
  initials: string
  name: string
  trade?: string
  jobsLabel?: string
  emptyMessage?: string
}
