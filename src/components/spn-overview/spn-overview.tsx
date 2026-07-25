import { useState } from "react"
import { figmaAssets } from "@/components/dashboard/assets"
import { TopNav } from "@/components/dashboard/TopNav"
import { SpnOverviewDevStateSwitcher } from "@/components/spn-overview/spn-overview-dev-state-switcher"
import { SpnOverviewTierCard } from "@/components/spn-overview/spn-overview-tier-card"
import { SpnOverviewClimbCard } from "@/components/spn-overview/spn-overview-climb-card"
import { SpnOverviewStatCard } from "@/components/spn-overview/spn-overview-stat-card"
import { SpnOverviewReferralCard } from "@/components/spn-overview/spn-overview-referral-card"
import { SpnOverviewNextMilestoneCard } from "@/components/spn-overview/spn-overview-next-milestone-card"
import {
  spnBadgesEarnedMock,
  spnClimbTiersMock,
  spnDateRangeLabelMock,
  spnMilestonesInProgressMock,
  spnNextMilestoneMock,
  spnProviderProfileMock,
  spnReferralProgressMock,
  spnTierProgressMock,
  type SpnOverviewStatus,
} from "@/components/spn-overview/spn-overview-mocks"

interface SpnOverviewProps {
  status?: SpnOverviewStatus
}

export function SpnOverview({ status: initialStatus = "loaded" }: SpnOverviewProps) {
  const [status, setStatus] = useState<SpnOverviewStatus>(initialStatus)

  const mobileStats = [
    { label: "Milestones:", value: `${spnMilestonesInProgressMock} in Progress` },
    { label: "Badges:", value: `${spnBadgesEarnedMock} Earned`, cardClassName: "bg-spn-gold-light" },
    { label: "Referrals:", value: `${spnReferralProgressMock.referralsMade} Completed` },
  ]

  return (
    <div className="min-w-0">
      <TopNav dateLabel={spnDateRangeLabelMock} profileName={spnProviderProfileMock.fullName} profileRole={spnProviderProfileMock.role} />

      <div className="mt-6 hidden items-center justify-between md:mt-8 md:flex">
        <div>
          <h1 className="text-2xl font-bold text-spn-ink">SPN Overview</h1>
          <p className="mt-1 text-lg font-semibold text-spn-ink/80">Your tier, progress, and rewards at a glance.</p>
        </div>
        <SpnOverviewDevStateSwitcher status={status} onStatusChange={setStatus} />
      </div>

      {/* Mobile layout: Tier card (with condensed stats) -> Next Milestone -> Your Climb */}
      <div className="mt-6 flex flex-col gap-6 md:hidden">
        <SpnOverviewTierCard status={status} tierProgress={spnTierProgressMock} mobileStats={mobileStats} />
        <SpnOverviewNextMilestoneCard status={status} nextMilestone={spnNextMilestoneMock} />
        <SpnOverviewClimbCard status={status} climbTiers={spnClimbTiersMock} />
      </div>

      {/* Desktop layout: empty state = single-column full-width; loaded = two-column grid */}
      {status === "empty" ? (
        <div className="mt-6 hidden flex-col gap-6 md:flex">
          <SpnOverviewTierCard status={status} tierProgress={spnTierProgressMock} />
          <SpnOverviewClimbCard status={status} climbTiers={spnClimbTiersMock} />
        </div>
      ) : (
        <div className="mt-6 hidden md:grid md:grid-cols-[minmax(0,572px)_minmax(0,488px)] md:gap-6">
          <div className="flex flex-col gap-6">
            <SpnOverviewTierCard status={status} tierProgress={spnTierProgressMock} />
            <SpnOverviewClimbCard status={status} climbTiers={spnClimbTiersMock} />
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-6">
              <SpnOverviewStatCard
                status={status}
                imageSrc={figmaAssets.milestoneCard}
                label="Milestones:"
                value={`${spnMilestonesInProgressMock} in Progress`}
                emptyValue="0 in Progress"
              />
              <SpnOverviewStatCard
                status={status}
                imageSrc={figmaAssets.award05}
                cardClassName="bg-spn-gold-light"
                label="Badges:"
                value={`${spnBadgesEarnedMock} Earned`}
                emptyValue="0 Earned"
              />
            </div>

            <SpnOverviewReferralCard status={status} referralProgress={spnReferralProgressMock} />
            <SpnOverviewNextMilestoneCard status={status} nextMilestone={spnNextMilestoneMock} />
          </div>
        </div>
      )}
    </div>
  )
}
