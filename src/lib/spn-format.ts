import type { SpnApiReferralStep, SpnApiTier } from "@/type/spn-api"
import type { SpnReferralMilestone, SpnReferralProgress, SpnTierLevel } from "@/components/spn-overview/spn-overview-mocks"

export function parseDecimal(value: string | number | null | undefined): number {
  if (value === null || value === undefined) {
    return 0
  }
  const parsed = typeof value === "number" ? value : Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}

export function formatNairaFull(value: string | number | null | undefined): string {
  const amount = parseDecimal(value)
  return `₦${amount.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`
}

export function formatNairaCompact(value: string | number | null | undefined): string {
  const amount = parseDecimal(value)
  const magnitude = Math.abs(amount)

  if (magnitude >= 1_000_000) {
    return `₦${trimTrailingZero((amount / 1_000_000).toFixed(1))}M`
  }
  if (magnitude >= 1_000) {
    return `₦${trimTrailingZero((amount / 1_000).toFixed(1))}K`
  }
  return formatNairaFull(amount)
}

function trimTrailingZero(value: string): string {
  return value.replace(/\.0$/, "")
}

export function capitalizeTier(tier: SpnApiTier | null | undefined): SpnTierLevel {
  if (!tier) {
    return "Bronze"
  }
  return `${tier.charAt(0).toUpperCase()}${tier.slice(1)}` as SpnTierLevel
}

export function computePercent(current: string | number | null | undefined, target: string | number | null | undefined): number {
  const currentAmount = parseDecimal(current)
  const targetAmount = parseDecimal(target)
  if (targetAmount <= 0) {
    return 0
  }
  return Math.max(0, Math.min(100, Math.round((currentAmount / targetAmount) * 100)))
}

export function getInitials(name: string | null | undefined, fallback = "?"): string {
  if (!name) {
    return fallback
  }
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return fallback
  }
  const first = parts[0]?.charAt(0) ?? ""
  const last = parts.length > 1 ? (parts[parts.length - 1]?.charAt(0) ?? "") : ""
  return `${first}${last}`.toUpperCase() || fallback
}

export function formatDateLong(value: string | null | undefined): string {
  if (!value) {
    return ""
  }
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return ""
  }
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })
}

export function formatMonthYear(value: string | null | undefined): string {
  if (!value) {
    return ""
  }
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return ""
  }
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" })
}

export function toReferralProgress(
  steps: SpnApiReferralStep[],
  made: number,
  nextReward: string | number | null | undefined,
  remainingToNext: number | null | undefined,
): SpnReferralProgress {
  const milestones: SpnReferralMilestone[] = steps.map((step) => ({
    threshold: step.threshold,
    achieved: step.achieved,
  }))

  const nextRewardCopy =
    remainingToNext != null && nextReward != null
      ? `${remainingToNext} more to unlock ${formatNairaFull(nextReward)}`
      : "You've unlocked every referral reward"

  return {
    referralsMade: made,
    nextRewardCopy,
    milestones,
  }
}
