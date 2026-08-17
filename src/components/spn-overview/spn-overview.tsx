import { useState } from "react"
import { GraduationCap, Medal } from "lucide-react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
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
  spnNotificationsMock,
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
  const [status, setStatus] = useState<SpnOverviewStatus>(initialStatus)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const mobileStats = [
    { label: "Milestones:", value: `${spnMilestonesInProgressMock} in Progress` },
    { label: "Badges:", value: `${spnBadgesEarnedMock} Earned`, cardClassName: "bg-spn-gold-light" },
    { label: "Referrals:", value: `${spnReferralProgressMock.referralsMade} Completed` },
  ]

  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] bg-white">
      <SpnOverviewSidebar
        providerProfile={spnProviderProfileMock}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex-1 px-4 py-6 sm:px-6 md:px-8 lg:px-10 lg:py-8">
        <SpnOverviewTopbar
          providerProfile={spnProviderProfileMock}
          dateRangeLabel={spnDateRangeLabelMock}
          notifications={spnNotificationsMock}
          status={status}
          onStatusChange={setStatus}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />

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

        {/* Desktop layout: two columns */}
        <div className="mt-8 hidden lg:grid lg:grid-cols-[1.18fr_1fr] lg:gap-6">
          <div className="flex flex-col gap-6">
            <SpnOverviewTierCard status={status} tierProgress={spnTierProgressMock} />
            <SpnOverviewClimbCard status={status} climbTiers={spnClimbTiersMock} />
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex gap-6">
              <SpnOverviewStatCard
                status={status}
                icon={GraduationCap}
                iconClassName="text-spn-green"
                label="Milestones:"
                value={`${spnMilestonesInProgressMock} in Progress`}
                emptyValue="0 in Progress"
              />
              <SpnOverviewStatCard
                status={status}
                icon={Medal}
                iconClassName="text-spn-bronze"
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
      </main>
    </div>
  )
}
