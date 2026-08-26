import type { SpnApiClimbStep, SpnApiOverview } from "@/type/spn-api"
import { capitalizeTier, computePercent, formatNairaCompact, formatNairaFull, parseDecimal, toReferralProgress } from "@/lib/spn-format"
import type { SpnClimbTier, SpnNextMilestone, SpnReferralProgress, SpnTierProgress } from "@/components/spn-overview/spn-overview-mocks"

export function toTierProgress(overview: SpnApiOverview): SpnTierProgress {
  const nextTierCopy =
    overview.advanceHint ??
    (overview.nextTier && overview.jobsToNextTier != null
      ? `${overview.jobsToNextTier} jobs to ${capitalizeTier(overview.nextTier)}`
      : "You've reached the top tier")

  return {
    currentTier: capitalizeTier(overview.currentTier),
    tierPercent: overview.progressPercent,
    jobsCompleted: overview.jobsCompleted,
    rewardEarnings: formatNairaFull(overview.rewardEarnings),
    nextTierCopy,
    earningsCurrent: formatNairaCompact(overview.earningsCurrent),
    earningsTarget: overview.earningsTarget ? formatNairaCompact(overview.earningsTarget) : "—",
    earningsPercent: computePercent(overview.earningsCurrent, overview.earningsTarget),
  }
}

function toClimbTier(step: SpnApiClimbStep): SpnClimbTier {
  return {
    tier: capitalizeTier(step.tier),
    requirement: `+${step.minJobs} Jobs · ${formatNairaCompact(step.minEarnings)}`,
    jobsRequirement: `${step.minJobs}+ Jobs`,
    isCurrent: step.status === "current",
    isLocked: step.status === "locked",
  }
}

export function toClimbTiers(overview: SpnApiOverview): SpnClimbTier[] {
  return overview.climb.map(toClimbTier)
}

export function toOverviewReferralProgress(overview: SpnApiOverview): SpnReferralProgress {
  return toReferralProgress(overview.referrals.steps, overview.referrals.made, overview.referrals.nextReward, overview.referrals.remainingToNext)
}

export function toNextMilestone(overview: SpnApiOverview): SpnNextMilestone {
  const milestone = overview.nextMilestone

  if (!milestone) {
    return {
      rewardAmount: "₦0",
      jobsCompletedCopy: "All milestones completed",
      jobsRemainingCopy: "You've reached every milestone available right now.",
      progressPercent: 100,
    }
  }

  const isJobCount = milestone.type === "job_count"
  const remaining = isJobCount ? (milestone.jobsRemaining ?? 0) : parseDecimal(milestone.earningsRemaining)
  const target = isJobCount ? Number(milestone.thresholdValue) : parseDecimal(milestone.thresholdValue)

  const remainingCopy = isJobCount ? `${remaining} jobs to go.` : `${formatNairaCompact(remaining)} to go.`
  const unlocksCopy = milestone.unlocksTier ? ` Also unlocks ${capitalizeTier(milestone.unlocksTier)} eligibility.` : ""
  const progressPercent = target > 0 ? Math.max(0, Math.min(100, Math.round((1 - remaining / target) * 100))) : 0

  return {
    rewardAmount: formatNairaFull(milestone.rewardAmount),
    jobsCompletedCopy: milestone.label,
    jobsRemainingCopy: `${remainingCopy}${unlocksCopy}`,
    progressPercent,
  }
}
