import { useState } from "react"
import { Briefcase, Gift, Landmark } from "lucide-react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { MilestonesTabs } from "@/components/milestones/milestones-tabs"
import { MilestonesTabContent } from "@/components/milestones/milestones-tab-content"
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
  spnNotificationsMock,
  spnProviderProfileMock,
  type SpnOverviewStatus,
} from "@/components/spn-overview/spn-overview-mocks"

export function Milestones() {
  const [status, setStatus] = useState<SpnOverviewStatus>("loaded")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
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
    <div className="mx-auto flex min-h-screen max-w-[1600px] bg-white">
      <SpnOverviewSidebar
        activeLabel="Milestones"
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

        <div className="mt-6 lg:mt-8">
          <h1 className="text-xl font-bold text-spn-ink sm:text-2xl">Milestones</h1>
          <p className="mt-1 text-base font-semibold text-spn-ink/80 sm:text-lg">
            Job and earnings thresholds, tracked side by side.
          </p>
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
      </main>
    </div>
  )
}
