import { useState } from "react"
import { SpnOverviewSidebar } from "@/components/spn-overview/spn-overview-sidebar"
import { SpnOverviewTopbar } from "@/components/spn-overview/spn-overview-topbar"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { ReferralsCodeCard } from "@/components/referrals/referrals-code-card"
import { ReferralsProgressCard } from "@/components/referrals/referrals-progress-card"
import { ReferralsEmptyNotice } from "@/components/referrals/referrals-empty-notice"
import { ReferralsList } from "@/components/referrals/referrals-list"
import { referralCodeMock, referralsListMock } from "@/components/referrals/referrals-mocks"
import {
  spnDateRangeLabelMock,
  spnNotificationsMock,
  spnProviderProfileMock,
  spnReferralProgressMock,
  type SpnOverviewStatus,
} from "@/components/spn-overview/spn-overview-mocks"

export function Referrals() {
  const [status, setStatus] = useState<SpnOverviewStatus>("loaded")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const isEmpty = status === "empty"
  const referrals = isEmpty ? [] : referralsListMock

  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] bg-white">
      <SpnOverviewSidebar
        activeLabel="Referrals"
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
          <h1 className="text-xl font-bold text-spn-ink sm:text-2xl">Referral Program</h1>
          <p className="mt-1 text-base font-semibold text-spn-ink/80 sm:text-lg">
            Invite artisans, track qualifying signups, earn rewards.
          </p>
        </div>

        {status === "error" ? (
          <SpnFullErrorState
            title="Couldn't load referrals"
            descriptionLines={["Check your connection and try again.", "Your referral code and history are safe."]}
            onRetry={() => setStatus("loaded")}
          />
        ) : (
          <div className="mt-6 grid grid-cols-1 items-start gap-4 lg:grid-cols-[420px_1fr]">
            <div className="flex flex-col gap-4">
              <ReferralsCodeCard code={referralCodeMock} />
              {isEmpty ? (
                <ReferralsEmptyNotice
                  centered
                  title="No referral activity yet"
                  description="Start sharing your code to track signups and rewards here."
                />
              ) : (
                <ReferralsProgressCard progress={spnReferralProgressMock} />
              )}
            </div>

            <ReferralsList referrals={referrals} />
          </div>
        )}
      </main>
    </div>
  )
}
