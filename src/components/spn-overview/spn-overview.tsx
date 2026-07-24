import { useState } from "react"
import { figmaAssets } from "@/components/dashboard/assets"
import { TopNav } from "@/components/dashboard/TopNav"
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
  // TEMP(state-switcher): status is lifted here so the dev-only States dropdown in
  // the topbar can override it. Once real fetches drive loading/empty/error, this
  // should come from that data instead of local state.
  const [status] = useState<SpnOverviewStatus>(initialStatus)

  const mobileStats = [
    { label: "Milestones:", value: `${spnMilestonesInProgressMock} in Progress` },
    { label: "Badges:", value: `${spnBadgesEarnedMock} Earned`, cardClassName: "bg-spn-gold-light" },
    { label: "Referrals:", value: `${spnReferralProgressMock.referralsMade} Completed` },
  ]

  return (
    <div className="min-w-0">
      <TopNav dateLabel={spnDateRangeLabelMock} profileName={spnProviderProfileMock.fullName} profileRole={spnProviderProfileMock.role} />

      <div className="mt-6 hidden lg:mt-8 lg:block">
        <h1 className="text-2xl font-bold text-spn-ink">SPN Overview</h1>
        <p className="mt-1 text-lg font-semibold text-spn-ink/80">Your tier, progress, and rewards at a glance.</p>
      </div>

      {/* Mobile layout: Tier card (with condensed stats) -> Next Milestone -> Your Climb */}
      <div className="mt-6 flex flex-col gap-6 lg:hidden">
        <SpnOverviewTierCard status={status} tierProgress={spnTierProgressMock} mobileStats={mobileStats} />
        <SpnOverviewNextMilestoneCard status={status} nextMilestone={spnNextMilestoneMock} />
        <SpnOverviewClimbCard status={status} climbTiers={spnClimbTiersMock} />
      </div>

      {/* Desktop layout: two proportioned columns matching Figma */}
      <div className="mt-6 hidden lg:grid lg:grid-cols-[minmax(0,572px)_minmax(0,488px)] lg:gap-6">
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
    </div>
  )
}
