import { useState } from "react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { ReferralsCodeCard } from "@/components/referrals/referrals-code-card"
import { ReferralsProgressCard } from "@/components/referrals/referrals-progress-card"
import { ReferralsEmptyNotice } from "@/components/referrals/referrals-empty-notice"
import { ReferralsList } from "@/components/referrals/referrals-list"
import { toReferralItem } from "@/components/referrals/referrals-view-model"
import { spnDateRangeLabelMock, spnNotificationsMock, type SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"
import { toReferralProgress } from "@/lib/spn-format"
import { useReferralsQuery } from "@/queries/referrals-queries"
import { useProviderDisplay } from "@/hooks/use-provider-display"

export function Referrals() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const providerProfile = useProviderDisplay()
  const { data, isLoading, isError, refetch } = useReferralsQuery()

  const status: SpnOverviewStatus = isLoading ? "loading" : isError ? "error" : "loaded"
  const referrals = data?.referrals.map(toReferralItem) ?? []
  const isEmpty = data ? data.made === 0 : false
  const referralProgress = data ? toReferralProgress(data.steps, data.made, data.nextReward, data.remainingToNext) : { referralsMade: 0, nextRewardCopy: "", milestones: [] }

  return (
    <div className="mx-auto flex min-h-screen max-w-spn-page bg-white">
      <SpnOverviewSidebar activeLabel="Referrals" providerProfile={providerProfile} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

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
          <h1 className="text-xl font-bold text-spn-ink sm:text-2xl">Referral Program</h1>
          <p className="mt-1 text-base font-semibold text-spn-ink/80 sm:text-lg">
            Invite artisans, track qualifying signups, earn rewards.
          </p>
        </div>

        {status === "error" ? (
          <SpnFullErrorState
            title="Couldn't load referrals"
            descriptionLines={["Check your connection and try again.", "Your referral code and history are safe."]}
            onRetry={() => refetch()}
          />
        ) : (
          <div className="mt-6 grid grid-cols-1 items-start gap-4 lg:grid-cols-[420px_minmax(0,1fr)]">
            <div className="flex flex-col gap-4">
              <ReferralsCodeCard code={data?.referralCode ?? ""} />
              {isEmpty ? (
                <ReferralsEmptyNotice
                  centered
                  title="No referral activity yet"
                  description="Start sharing your code to track signups and rewards here."
                />
              ) : (
                <ReferralsProgressCard progress={referralProgress} />
              )}
            </div>

            <ReferralsList referrals={referrals} />
          </div>
        )}
      </main>
    </div>
  )
}
