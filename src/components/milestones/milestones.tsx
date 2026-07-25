import { useState } from "react"
import { Briefcase, Gift, Landmark } from "lucide-react"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { TopNav } from "@/components/dashboard/TopNav"
import { MilestonesTabs } from "@/components/milestones/milestones-tabs"
import { MilestonesTabContent } from "@/components/milestones/milestones-tab-content"
import { SpnOverviewDevStateSwitcher } from "@/components/spn-overview/spn-overview-dev-state-switcher" // Import the state switcher
import {
  milestonesEarningsEmptyBanner,
  milestonesEarningsEmptyMock,
  milestonesEarningsMock,
  milestonesJobsEmptyBanner,
  milestonesJobsEmptyMock,
  milestonesJobsMock,
  type MilestoneCategoryId,
} from "@/components/milestones/milestones-mocks"
import {
  spnDateRangeLabelMock,
  spnProviderProfileMock,
  type SpnOverviewStatus,
} from "@/components/spn-overview/spn-overview-mocks"

export function Milestones() {
  const [status, setStatus] = useState<SpnOverviewStatus>("loaded")
  const [activeCategory, setActiveCategory] = useState<MilestoneCategoryId>("jobs")

  const isEmpty = status === "empty"

  const categoryData = isEmpty
    ? activeCategory === "jobs"
      ? milestonesJobsEmptyMock
      : milestonesEarningsEmptyMock
    : activeCategory === "jobs"
      ? milestonesJobsMock
      : milestonesEarningsMock

  const emptyBanner = isEmpty
    ? activeCategory === "jobs"
      ? milestonesJobsEmptyBanner
      : milestonesEarningsEmptyBanner
    : undefined

  const earningsIcon = isEmpty ? Gift : activeCategory === "jobs" ? Landmark : Briefcase

  return (
    <div className="min-w-0">
      <TopNav dateLabel={spnDateRangeLabelMock} profileName={spnProviderProfileMock.fullName} profileRole={spnProviderProfileMock.role} />

      <div className="mt-6 flex items-center justify-between lg:mt-8"> {/* Modified div for alignment */}
        <div>
          <h1 className="text-xl font-bold text-spn-ink sm:text-2xl">Milestones</h1>
          <p className="mt-1 text-base font-semibold text-spn-ink/80 sm:text-lg">
            Job and earnings thresholds, tracked side by side.
          </p>
        </div>
        <SpnOverviewDevStateSwitcher status={status} onStatusChange={setStatus} /> {/* Add the state switcher */}
      </div>

      {status === "error" ? (
        <SpnFullErrorState
          title="Couldn't load milestones"
          descriptionLines={["Check your connection and try again.", "Nothing you have achieved has been lost."]}
          onRetry={() => setStatus("loaded")}
        />
      ) : (
        <div className="mt-6">
          <MilestonesTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
          <MilestonesTabContent categoryData={categoryData} earningsIcon={earningsIcon} emptyBanner={emptyBanner} />
        </div>
      )}
    </div>
  )
}