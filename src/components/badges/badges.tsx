import { useState } from "react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { BadgesSummaryPill } from "@/components/badges/badges-summary-pill"
import { BadgesSection } from "@/components/badges/badges-section"
import { toBadgeSections } from "@/components/badges/badges-view-model"
import { spnDateRangeLabelMock, spnNotificationsMock, type SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"
import { useBadgesQuery } from "@/queries/badges-queries"
import { useProviderDisplay } from "@/hooks/use-provider-display"

export function Badges() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const providerProfile = useProviderDisplay()
  const { data, isLoading, isError, refetch } = useBadgesQuery()

  const status: SpnOverviewStatus = isLoading ? "loading" : isError ? "error" : "loaded"
  const sections = data ? toBadgeSections(data) : []

  return (
    <div className="mx-auto flex min-h-screen max-w-spn-page bg-white">
      <SpnOverviewSidebar activeLabel="Badges" providerProfile={providerProfile} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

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
          <h1 className="text-xl font-bold text-spn-ink sm:text-2xl">Badges</h1>
          <p className="mt-1 text-base font-semibold text-spn-ink/80 sm:text-lg">
            Every achievement you have unlocked on Servease
          </p>
        </div>

        {status === "error" ? (
          <SpnFullErrorState
            title="Couldn't load badges"
            descriptionLines={["Check your connection and try again.", "Badges we've already earned are safe."]}
            onRetry={() => refetch()}
          />
        ) : (
          <div className="mt-6 flex flex-col gap-4">
            <BadgesSummaryPill achievedCount={data?.earned ?? 0} totalCount={data?.total ?? 0} />

            {sections.map((section) => (
              <BadgesSection key={section.id} section={section} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
