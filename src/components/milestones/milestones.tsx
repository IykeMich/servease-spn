import { useState } from "react"
import { Briefcase, Landmark } from "lucide-react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { MilestonesTabs } from "@/components/milestones/milestones-tabs"
import { MilestonesTabContent } from "@/components/milestones/milestones-tab-content"
import { toEmptyBanner, toMilestoneCategoryData } from "@/components/milestones/milestones-view-model"
import type { MilestoneCategoryId } from "@/components/milestones/milestones-mocks"
import { spnDateRangeLabelMock, spnNotificationsMock, type SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"
import { useMilestonesQuery } from "@/queries/milestones-queries"
import { useProviderDisplay } from "@/hooks/use-provider-display"

export function Milestones() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<MilestoneCategoryId>("jobs")
  const providerProfile = useProviderDisplay()
  const { data, isLoading, isError, refetch } = useMilestonesQuery()

  const status: SpnOverviewStatus = isLoading ? "loading" : isError ? "error" : "loaded"

  const activeTab = data ? (activeCategory === "jobs" ? data.jobs : data.earnings) : undefined
  const categoryData = activeTab ? toMilestoneCategoryData(activeCategory, activeTab) : undefined
  const isEmpty = activeTab ? activeTab.achieved === 0 : false
  const emptyBanner = isEmpty && activeTab ? toEmptyBanner(activeCategory, activeTab) : undefined
  const earningsIcon = isEmpty ? Landmark : activeCategory === "jobs" ? Landmark : Briefcase

  return (
    <div className="mx-auto flex min-h-screen max-w-spn-page bg-white">
      <SpnOverviewSidebar activeLabel="Milestones" providerProfile={providerProfile} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="flex-1 px-4 py-6 sm:px-6 md:px-8 lg:px-10 lg:py-8">
        <SpnOverviewTopbar
          providerProfile={providerProfile}
          dateRangeLabel={spnDateRangeLabelMock}
          notifications={spnNotificationsMock}
          status={status}
          onRetry={() => refetch()}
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
            onRetry={() => refetch()}
          />
        ) : (
          <div className="mt-6">
            <MilestonesTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
            {categoryData && (
              <MilestonesTabContent categoryData={categoryData} earningsIcon={earningsIcon} emptyBanner={emptyBanner} />
            )}
          </div>
        )}
      </main>
    </div>
  )
}
