export type ReferralStatus = "Rewarded" | "Qualifying" | "Pending"

export interface ReferralItem {
  id: string
  initials: string
  name: string
  dateLabel: string
  jobsLabel: string
  status: ReferralStatus
}
