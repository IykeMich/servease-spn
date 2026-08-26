import { useState } from "react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { LeaderboardPodium } from "@/components/leaderboard/leaderboard-podium"
import { LeaderboardRankings } from "@/components/leaderboard/leaderboard-rankings"
import { toLeaderboardCurrentUser, toLeaderboardPodium, toLeaderboardRows } from "@/components/leaderboard/leaderboard-view-model"
import { spnDateRangeLabelMock, spnNotificationsMock, type SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"
import { useLeaderboardQuery } from "@/queries/leaderboard-queries"
import { useProviderDisplay } from "@/hooks/use-provider-display"

export function Leaderboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const providerProfile = useProviderDisplay()
  const { data, isLoading, isError, refetch } = useLeaderboardQuery()

  const status: SpnOverviewStatus = isLoading ? "loading" : isError ? "error" : "loaded"
  const topProviders = data?.topProviders ?? []
  const currentUser = data
    ? toLeaderboardCurrentUser(data.currentProvider)
    : {
        initials: providerProfile.initials,
        name: `${providerProfile.fullName} (You)`,
        emptyMessage: "Complete your first job this month to appear on the leaderboard.",
      }

  return (
    <div className="mx-auto flex min-h-screen max-w-spn-page bg-white">
      <SpnOverviewSidebar activeLabel="Leaderboard" providerProfile={providerProfile} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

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
          <h1 className="text-xl font-bold text-spn-ink sm:text-2xl">Leaderboard</h1>
          <p className="mt-1 text-base font-semibold text-spn-ink/80 sm:text-lg">
            Top providers this month, ranked by jobs completed.
          </p>
        </div>

        {status === "error" ? (
          <SpnFullErrorState
            title="Couldn't load the leaderboard"
            descriptionLines={["Check your connection and try again."]}
            onRetry={() => refetch()}
          />
        ) : (
          <div className="mt-6 grid grid-cols-1 items-start gap-4 lg:grid-cols-[520px_minmax(0,1fr)]">
            <LeaderboardPodium entries={toLeaderboardPodium(topProviders)} />
            <LeaderboardRankings rows={toLeaderboardRows(topProviders)} currentUser={currentUser} />
          </div>
        )}
      </main>
    </div>
  )
}
