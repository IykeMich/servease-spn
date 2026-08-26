import { formatDateLong, formatNairaCompact, formatNairaFull } from "@/lib/spn-format"
import type { SpnApiMilestonePortalItem, SpnApiMilestonePortalTab } from "@/type/spn-api"
import type { MilestoneCategoryData, MilestoneCategoryId, MilestoneEmptyBanner, MilestoneThreshold } from "@/components/milestones/milestones-mocks"

function toThreshold(item: SpnApiMilestonePortalItem): MilestoneThreshold {
  const status = item.status === "completed" ? "achieved" : item.status === "up_next" ? "upNext" : "locked"
  const isJobCount = item.type === "job_count"
  const formatValue = (value: string) => (isJobCount ? value : formatNairaCompact(value))

  const subtitleParts = [item.perk, item.unlocksTier ? `Also unlocks ${item.unlocksTier} eligibility` : undefined].filter(Boolean)

  return {
    id: item.milestoneId,
    title: item.title,
    rewardAmount: formatNairaFull(item.rewardAmount),
    status,
    subtitle: subtitleParts.length > 0 ? subtitleParts.join(" · ") : undefined,
    currentProgressLabel: status === "upNext" ? `${formatValue(item.current)}/${formatValue(item.target)}` : undefined,
    remainingLabel:
      status === "upNext" ? (isJobCount ? `${item.remaining} jobs to go.` : `${formatNairaCompact(item.remaining)} to go.`) : undefined,
    progressPercent: status === "upNext" ? item.progressPercent : undefined,
    achievedDateLabel: status === "achieved" && item.achievedAt ? `Achieved ${formatDateLong(item.achievedAt)}` : undefined,
  }
}

export function toMilestoneCategoryData(id: MilestoneCategoryId, tab: SpnApiMilestonePortalTab): MilestoneCategoryData {
  return {
    id,
    achievedCount: tab.achieved,
    totalCount: tab.total,
    totalEarningsLabel: formatNairaCompact(tab.reward),
    thresholds: tab.items.map(toThreshold),
  }
}

export function toEmptyBanner(id: MilestoneCategoryId, tab: SpnApiMilestonePortalTab): MilestoneEmptyBanner {
  return {
    title: "No milestones reached yet",
    description: tab.emptyHint ?? `Complete more ${id === "jobs" ? "jobs" : "earnings"} to unlock your first reward.`,
  }
}
