import { Medal } from "lucide-react"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { SpnProgressBar } from "@/components/spn-overview/spn-overview-progress-bar"
import { SpnOverviewErrorState } from "@/components/spn-overview/spn-overview-error-state"
import { SpnOverviewTierRing } from "@/components/spn-overview/spn-overview-tier-ring"
import badgeIcon from "@/assets/figma/icons/badge1.png"
import type { SpnOverviewStatus, SpnTierProgress } from "@/components/spn-overview/spn-overview-mocks"

interface SpnOverviewMobileStat {
  label: string
  value: string
  cardClassName?: string
}

interface SpnOverviewTierCardProps {
  status: SpnOverviewStatus
  tierProgress: SpnTierProgress
  mobileStats?: SpnOverviewMobileStat[]
}

export function SpnOverviewTierCard({ status, tierProgress, mobileStats }: SpnOverviewTierCardProps) {
  const isLoading = status === "loading"
  const isEmpty = status === "empty"
  const isError = status === "error"

  return (
    <SpnCard
      className="w-full max-w-[572px] p-5 text-white sm:p-6 lg:h-[245px]"
      style={{ background: "linear-gradient(135deg, #28682fcc, #00543a)" }}
    >
      {isError ? (
        <SpnOverviewErrorState tone="onDark" className="min-h-45" message="Couldn't load your tier progress." />
      ) : isEmpty ? (
        <div className="flex flex-wrap items-center gap-4 py-2">
          <SpnOverviewTierRing percent={50} arcColor="#ffffff59" trackColor="#ffffff26" innerClassName="bg-black">
            <Medal className="size-6 text-white" strokeWidth={1.5} />
          </SpnOverviewTierRing>
          <div className="flex flex-col gap-1.5">
            <span className="text-xl font-black">Not yet ranked</span>
            <span className="max-w-xs text-sm font-medium text-white/90">
              Complete your first 25 jobs to unlock Bronze and start earning SPN rewards.
            </span>
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span className="text-[9px] tracking-wide">YOUR TIER</span>
            {!isLoading && (
              <div className="flex flex-col items-end gap-1 text-[9px]">
                <span>Jobs Completed: {tierProgress.jobsCompleted}</span>
                <span>Reward Earnings: {tierProgress.rewardEarnings}</span>
              </div>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            {isLoading ? (
              <div className="size-30.5 shrink-0 animate-pulse rounded-full bg-white/15" />
            ) : (
              <SpnOverviewTierRing
                percent={tierProgress.tierPercent}
                arcColor="#f4c34a"
                trackColor="#f4c34a66"
                innerClassName="bg-[#1d5a44]"
              >
                <img alt="Badge" className="size-6" src={badgeIcon} />
                <span className="text-xs font-extrabold">{tierProgress.tierPercent}%</span>
              </SpnOverviewTierRing>
            )}

            {isLoading ? (
              <div className="flex flex-col gap-2">
                <div className="h-6 w-24 animate-pulse rounded bg-white/20" />
                <div className="h-3 w-32 animate-pulse rounded bg-white/20" />
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <span className="text-lg font-black">{tierProgress.currentTier}</span>
                <span className="text-[9px]">{tierProgress.nextTierCopy}</span>
              </div>
            )}
          </div>

          <div className="mt-auto flex flex-col gap-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                <span>Earnings towards Platinum</span>
                {!isLoading && (
                  <span className="font-extrabold">
                    {tierProgress.earningsCurrent} / {tierProgress.earningsTarget}
                  </span>
                )}
              </div>
              <div className="mt-2">
                <SpnProgressBar
                  percent={isLoading ? 0 : tierProgress.earningsPercent}
                  trackClassName="bg-spn-gold/30"
                  fillClassName="bg-spn-gold"
                />
              </div>
            </div>
            <p className="text-xs font-semibold">Both job count and earnings must be met to advance.</p>
          </div>

          {mobileStats && !isLoading && (
            <div className="mt-4 grid grid-cols-3 gap-2 lg:hidden">
              {mobileStats.map((stat) => (
                <div key={stat.label} className={`rounded-xl bg-white p-2.5 ${stat.cardClassName ?? ""}`}>
                  <span className="block text-[11px] font-semibold text-spn-ink/70">{stat.label}</span>
                  <span className="mt-0.5 block text-xs font-bold text-spn-ink">{stat.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </SpnCard>
  )
}
