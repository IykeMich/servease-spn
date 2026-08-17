import leaderboardAkiki from "@/assets/image/leaderboard-akiki.png"
import leaderboardChidi from "@/assets/image/leaderboard-chidi.jpeg"
import leaderboardFestus from "@/assets/image/leaderboard-festus.jpeg"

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

// TODO(orval): replace with useGetLeaderboardPodium()
export const leaderboardPodiumMock: LeaderboardPodiumEntry[] = [
  { position: 2, avatarUrl: leaderboardChidi, name: "Chidi Obi", trade: "Plumber", jobsLabel: "125 Jobs", accentColor: "var(--color-spn-bronze)" },
  { position: 1, avatarUrl: leaderboardAkiki, name: "Isaac Okiki", trade: "Electrician", jobsLabel: "205 Jobs", accentColor: "#ffbb4c", rankLabel: "#No 1 on board" },
  { position: 3, avatarUrl: leaderboardFestus, name: "Festus Raymond", trade: "Carpenter", jobsLabel: "101 Jobs", accentColor: "var(--color-spn-silver)" },
]

// TODO(orval): replace with useGetLeaderboardRows()
export const leaderboardRowsMock: LeaderboardRow[] = [
  { rank: 4, initials: "CO", name: "Chidi Obi", trade: "Plumber", jobsLabel: "97 Jobs" },
  { rank: 5, initials: "JA", name: "Jack Adesanya", trade: "Plumber", jobsLabel: "92 Jobs" },
  { rank: 6, initials: "RA", name: "Rachel Ade", trade: "Makeup Artist", jobsLabel: "88 Jobs" },
  { rank: 7, initials: "NA", name: "Ngozi Adiche", trade: "Private Chef", jobsLabel: "79 Jobs" },
  { rank: 8, initials: "YB", name: "Yusuf Bello", trade: "Electrician", jobsLabel: "72 Jobs" },
  { rank: 9, initials: "GE", name: "Grace Effiong", trade: "Painter", jobsLabel: "68 Jobs" },
  { rank: 10, initials: "KO", name: "Kelvin Okoye", trade: "Mechanic", jobsLabel: "64 Jobs" },
  { rank: 11, initials: "AC", name: "Adaeze Chukwu", trade: "Carpenter", jobsLabel: "59 Jobs" },
  { rank: 12, initials: "MI", name: "Musa Ibrahim", trade: "Cleaner", jobsLabel: "56 Jobs" },
  { rank: 13, initials: "TE", name: "Tobi Egwu", trade: "Plumber", jobsLabel: "54 Jobs" },
  { rank: 14, initials: "BN", name: "Blessing Nnamdi", trade: "Hairdresser", jobsLabel: "51 Jobs" },
  { rank: 15, initials: "SA", name: "Samuel Afolabi", trade: "Mechanic", jobsLabel: "49 Jobs" },
  { rank: 16, initials: "CU", name: "Chioma Uche", trade: "Makeup Artist", jobsLabel: "47 Jobs" },
  { rank: 17, initials: "DO", name: "David Okafor", trade: "Electrician", jobsLabel: "45 Jobs" },
  { rank: 18, initials: "FA", name: "Funmi Adebayo", trade: "Cleaner", jobsLabel: "43 Jobs" },
  { rank: 19, initials: "PE", name: "Peter Eze", trade: "Carpenter", jobsLabel: "41 Jobs" },
  { rank: 20, initials: "HI", name: "Halima Ibrahim", trade: "Painter", jobsLabel: "38 Jobs" },
  { rank: 21, initials: "OJ", name: "Obinna Joseph", trade: "Plumber", jobsLabel: "36 Jobs" },
  { rank: 22, initials: "ZM", name: "Zainab Musa", trade: "Private Chef", jobsLabel: "34 Jobs" },
  { rank: 23, initials: "KA", name: "Kunle Ajayi", trade: "Mechanic", jobsLabel: "31 Jobs" },
  { rank: 24, initials: "ES", name: "Esther Solomon", trade: "Hairdresser", jobsLabel: "29 Jobs" },
]

// TODO(orval): replace with useGetLeaderboardCurrentUser()
export const leaderboardCurrentUserMock: LeaderboardCurrentUser = {
  rank: 25,
  initials: "LO",
  name: "Linda Okoye (You)",
  trade: "Private Chef",
  jobsLabel: "26 Jobs",
}

// TODO(orval): replace with useGetLeaderboardCurrentUser() empty-state response
export const leaderboardCurrentUserEmptyMock: LeaderboardCurrentUser = {
  initials: "LO",
  name: "Linda Okoye (You)",
  emptyMessage: "Complete your first job to appear on the leaderboard",
}
