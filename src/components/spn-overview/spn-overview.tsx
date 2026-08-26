import { useState } from "react"
import { GraduationCap, Medal } from "lucide-react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnOverviewTierCard } from "@/components/spn-overview/spn-overview-tier-card"
import { SpnOverviewClimbCard } from "@/components/spn-overview/spn-overview-climb-card"
import { SpnOverviewStatCard } from "@/components/spn-overview/spn-overview-stat-card"
import { SpnOverviewReferralCard } from "@/components/spn-overview/spn-overview-referral-card"
import { SpnOverviewNextMilestoneCard } from "@/components/spn-overview/spn-overview-next-milestone-card"
import { toClimbTiers, toNextMilestone, toOverviewReferralProgress, toTierProgress } from "@/components/spn-overview/spn-overview-view-model"
import { spnDateRangeLabelMock, spnNotificationsMock, type SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"
import { useOverviewQuery } from "@/queries/overview-queries"
import { useProviderDisplay } from "@/hooks/use-provider-display"

export function SpnOverview() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const providerProfile = useProviderDisplay()
  const { data: overview, isLoading, isError, refetch } = useOverviewQuery()

  const status: SpnOverviewStatus = isLoading ? "loading" : isError ? "error" : !overview || !overview.ranked ? "empty" : "loaded"

  const tierProgress = overview
    ? toTierProgress(overview)
    : { currentTier: "Bronze" as const, tierPercent: 0, jobsCompleted: 0, rewardEarnings: "₦0", nextTierCopy: "", earningsCurrent: "₦0", earningsTarget: "—", earningsPercent: 0 }
  const climbTiers = overview ? toClimbTiers(overview) : []
  const referralProgress = overview ? toOverviewReferralProgress(overview) : { referralsMade: 0, nextRewardCopy: "", milestones: [] }
  const nextMilestone = overview
    ? toNextMilestone(overview)
    : { rewardAmount: "₦0", jobsCompletedCopy: "", jobsRemainingCopy: "", progressPercent: 0 }
  const milestonesInProgress = overview?.milestonesInProgress ?? 0
  const badgesEarned = overview?.badgesEarned ?? 0

  const mobileStats = [
    { label: "Milestones:", value: `${milestonesInProgress} in Progress` },
    { label: "Badges:", value: `${badgesEarned} Earned`, cardClassName: "bg-spn-gold-light" },
    { label: "Referrals:", value: `${referralProgress.referralsMade} Completed` },
  ]

  return (
    <div className="mx-auto flex min-h-screen max-w-spn-page bg-white">
      <SpnOverviewSidebar providerProfile={providerProfile} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="flex-1 px-4 py-6 sm:px-6 md:px-8 lg:px-10 lg:py-8">
        <SpnOverviewTopbar
          providerProfile={providerProfile}
          dateRangeLabel={spnDateRangeLabelMock}
          notifications={spnNotificationsMock}
          status={status}
          onRetry={() => refetch()}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />

        <div className="mt-6 hidden lg:mt-8 lg:block">
          <h1 className="text-2xl font-bold text-spn-ink">SPN Overview</h1>
          <p className="mt-1 text-lg font-semibold text-spn-ink/80">Your tier, progress, and rewards at a glance.</p>
        </div>

        {/* Mobile layout: Tier card (with condensed stats) -> Next Milestone -> Your Climb */}
        <div className="mt-6 flex flex-col gap-6 lg:hidden">
          <SpnOverviewTierCard status={status} tierProgress={tierProgress} mobileStats={mobileStats} />
          <SpnOverviewNextMilestoneCard status={status} nextMilestone={nextMilestone} />
          <SpnOverviewClimbCard status={status} climbTiers={climbTiers} />
        </div>

        {/* Desktop layout: two columns */}
        <div className="mt-8 hidden lg:grid lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)] lg:gap-6">
          <div className="flex flex-col gap-6">
            <SpnOverviewTierCard status={status} tierProgress={tierProgress} />
            <SpnOverviewClimbCard status={status} climbTiers={climbTiers} />
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex gap-6">
              <SpnOverviewStatCard
                status={status}
                icon={GraduationCap}
                iconClassName="text-spn-green"
                label="Milestones:"
                value={`${milestonesInProgress} in Progress`}
                emptyValue="0 in Progress"
              />
              <SpnOverviewStatCard
                status={status}
                icon={Medal}
                iconClassName="text-spn-bronze"
                cardClassName="bg-spn-gold-light"
                label="Badges:"
                value={`${badgesEarned} Earned`}
                emptyValue="0 Earned"
              />
            </div>

            <SpnOverviewReferralCard status={status} referralProgress={referralProgress} />
            <SpnOverviewNextMilestoneCard status={status} nextMilestone={nextMilestone} />
          </div>
        </div>
      </main>
    </div>
  )
}
