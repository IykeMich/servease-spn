export type ReferralStatus = "Rewarded" | "Qualifying" | "Pending"

export interface ReferralItem {
  id: string
  initials: string
  name: string
  dateLabel: string
  jobsLabel: string
  status: ReferralStatus
}

// TODO(orval): replace with useGetReferralCode()
export const referralCodeMock = "SPN-ABC12"

// TODO(orval): replace with useGetReferrals()
export const referralsListMock: ReferralItem[] = [
  { id: "1", initials: "TA", name: "Tunde Ajayi", dateLabel: "24 June 2026", jobsLabel: "12 Jobs Completed", status: "Rewarded" },
  { id: "2", initials: "CO", name: "Chiamaka Obi", dateLabel: "20 June 2026", jobsLabel: "8 Jobs Completed", status: "Rewarded" },
  { id: "3", initials: "ER", name: "Emeka Ralph", dateLabel: "16 June 2026", jobsLabel: "0 Jobs Completed", status: "Qualifying" },
  { id: "4", initials: "JA", name: "John Adeyemi", dateLabel: "15 June 2026", jobsLabel: "Not yet registered", status: "Pending" },
  { id: "5", initials: "SN", name: "Sophia Nweze", dateLabel: "10 June 2026", jobsLabel: "Not yet registered", status: "Pending" },
]
