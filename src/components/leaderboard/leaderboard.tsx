import { useState } from "react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { LeaderboardPodium } from "@/components/leaderboard/leaderboard-podium"
import { LeaderboardRankings } from "@/components/leaderboard/leaderboard-rankings"
import {
  leaderboardCurrentUserEmptyMock,
  leaderboardCurrentUserMock,
  leaderboardPodiumMock,
  leaderboardRowsMock,
} from "@/components/leaderboard/leaderboard-mocks"
import {
  spnDateRangeLabelMock,
  spnNotificationsMock,
  spnProviderProfileMock,
  type SpnOverviewStatus,
} from "@/components/spn-overview/spn-overview-mocks"

export function Leaderboard() {
  const [status, setStatus] = useState<SpnOverviewStatus>("loaded")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const currentUser = status === "empty" ? leaderboardCurrentUserEmptyMock : leaderboardCurrentUserMock

  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] bg-white">
      <SpnOverviewSidebar
        activeLabel="Leaderboard"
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
          <h1 className="text-xl font-bold text-spn-ink sm:text-2xl">Leaderboard</h1>
          <p className="mt-1 text-base font-semibold text-spn-ink/80 sm:text-lg">
            Top providers this month, ranked by jobs completed.
          </p>
        </div>

        {status === "error" ? (
          <SpnFullErrorState
            title="Couldn't load the leaderboard"
            descriptionLines={["Check your connection and try again."]}
            onRetry={() => setStatus("loaded")}
          />
        ) : (
          <div className="mt-6 grid grid-cols-1 items-start gap-4 lg:grid-cols-[520px_1fr]">
            <LeaderboardPodium entries={leaderboardPodiumMock} />
            <LeaderboardRankings rows={leaderboardRowsMock} currentUser={currentUser} />
          </div>
        )}
      </main>
    </div>
  )
}
