import type { LucideIcon } from "lucide-react"
import { Award, BadgeCheck, Briefcase, Wallet } from "lucide-react"

export interface BadgeItem {
  id: string
  label: string
  icon: LucideIcon
  achieved: boolean
  accentColor: string
  dateLabel?: string
}

export interface BadgeSectionData {
  id: string
  title: string
  items: BadgeItem[]
}

const spnGreen = "#0b7a5f"

// TODO(orval): replace with useGetSpnBadges()
export const badgesSectionsMock: BadgeSectionData[] = [
  {
    id: "tier",
    title: "Tier Badges",
    items: [
      { id: "bronze", label: "Bronze", icon: Award, achieved: true, accentColor: "var(--color-spn-bronze)", dateLabel: "May 2025" },
      { id: "silver", label: "Silver", icon: Award, achieved: true, accentColor: "var(--color-spn-silver)", dateLabel: "Dec 2025" },
      { id: "gold", label: "Gold", icon: Award, achieved: true, accentColor: "#ffbb4c", dateLabel: "April 2026" },
      { id: "platinum", label: "Platinum", icon: Award, achieved: false, accentColor: spnGreen },
    ],
  },
  {
    id: "milestones",
    title: "Milestones Earned",
    items: [
      { id: "100-jobs", label: "100 Jobs", icon: Briefcase, achieved: true, accentColor: spnGreen, dateLabel: "March 2025" },
      { id: "1m", label: "#1M", icon: Wallet, achieved: true, accentColor: spnGreen, dateLabel: "June 2025" },
      { id: "200-jobs", label: "200 Jobs", icon: Briefcase, achieved: true, accentColor: spnGreen, dateLabel: "March 2025" },
      { id: "10m", label: "#10M", icon: Wallet, achieved: true, accentColor: spnGreen, dateLabel: "Feb 2025" },
      { id: "500-jobs", label: "500 Jobs", icon: Briefcase, achieved: false, accentColor: spnGreen },
      { id: "50m", label: "#50M", icon: Wallet, achieved: false, accentColor: spnGreen },
      { id: "100m", label: "#100M", icon: Wallet, achieved: false, accentColor: spnGreen },
    ],
  },
  {
    id: "special",
    title: "Special",
    items: [
      { id: "verified-provider", label: "Verified Provider", icon: BadgeCheck, achieved: true, accentColor: spnGreen, dateLabel: "March 2025" },
      { id: "ambassador", label: "Ambassador", icon: Briefcase, achieved: false, accentColor: spnGreen },
    ],
  },
]

// TODO(orval): replace with useGetSpnBadges() empty-state response
export const badgesSectionsEmptyMock: BadgeSectionData[] = badgesSectionsMock.map((section) => ({
  ...section,
  items: section.items.map((item) => ({ ...item, achieved: false, dateLabel: undefined })),
}))

export function countAchievedBadges(sections: BadgeSectionData[]): number {
  return sections.reduce((total, section) => total + section.items.filter((item) => item.achieved).length, 0)
}

export function countTotalBadges(sections: BadgeSectionData[]): number {
  return sections.reduce((total, section) => total + section.items.length, 0)
}
