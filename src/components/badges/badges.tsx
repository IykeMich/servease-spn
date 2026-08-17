import { useState } from "react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { BadgesSummaryPill } from "@/components/badges/badges-summary-pill"
import { BadgesSection } from "@/components/badges/badges-section"
import { badgesSectionsEmptyMock, badgesSectionsMock, countAchievedBadges, countTotalBadges } from "@/components/badges/badges-mocks"
import {
  spnDateRangeLabelMock,
  spnNotificationsMock,
  spnProviderProfileMock,
  type SpnOverviewStatus,
} from "@/components/spn-overview/spn-overview-mocks"

export function Badges() {
  const [status, setStatus] = useState<SpnOverviewStatus>("loaded")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const sections = status === "empty" ? badgesSectionsEmptyMock : badgesSectionsMock

  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] bg-white">
      <SpnOverviewSidebar
        activeLabel="Badges"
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
          <h1 className="text-xl font-bold text-spn-ink sm:text-2xl">Badges</h1>
          <p className="mt-1 text-base font-semibold text-spn-ink/80 sm:text-lg">
            Every achievement you have unlocked on Servease
          </p>
        </div>

        {status === "error" ? (
          <SpnFullErrorState
            title="Couldn't load badges"
            descriptionLines={["Check your connection and try again.", "Badges we've already earned are safe."]}
            onRetry={() => setStatus("loaded")}
          />
        ) : (
          <div className="mt-6 flex flex-col gap-4">
            <BadgesSummaryPill achievedCount={countAchievedBadges(sections)} totalCount={countTotalBadges(sections)} />

            {sections.map((section) => (
              <BadgesSection key={section.id} section={section} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
