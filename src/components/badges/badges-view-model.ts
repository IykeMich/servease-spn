import { Award, BadgeCheck, Briefcase, Wallet } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { formatMonthYear } from "@/lib/spn-format"
import type { SpnApiBadgeItem, SpnApiBadgesResponse, SpnApiTier } from "@/type/spn-api"
import type { BadgeItem, BadgeSectionData } from "@/components/badges/badges-mocks"

const spnGreen = "#0b7a5f"

const tierAccentColors: Record<SpnApiTier, string> = {
  bronze: "var(--color-spn-bronze)",
  silver: "var(--color-spn-silver)",
  gold: "#ffbb4c",
  platinum: spnGreen,
}

const kindIcons: Record<SpnApiBadgeItem["kind"], LucideIcon> = {
  tier: Award,
  job_count: Briefcase,
  revenue: Wallet,
  verified: BadgeCheck,
  ambassador: Briefcase,
}

function toBadgeItem(item: SpnApiBadgeItem): BadgeItem {
  return {
    id: item.id,
    label: item.title,
    icon: kindIcons[item.kind],
    achieved: item.unlocked,
    accentColor: item.kind === "tier" && item.tier ? tierAccentColors[item.tier] : spnGreen,
    dateLabel: item.earnedAt ? formatMonthYear(item.earnedAt) : undefined,
  }
}

export function toBadgeSections(response: SpnApiBadgesResponse): BadgeSectionData[] {
  return [
    { id: "tier", title: "Tier Badges", items: response.tiers.map(toBadgeItem) },
    { id: "milestones", title: "Milestones Earned", items: response.milestones.map(toBadgeItem) },
    { id: "special", title: "Special", items: response.special.map(toBadgeItem) },
  ]
}
