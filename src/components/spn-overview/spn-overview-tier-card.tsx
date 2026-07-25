import { cn } from "@/lib/utils"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { SpnProgressBar } from "@/components/spn-overview/spn-overview-progress-bar"
import { SpnOverviewErrorState } from "@/components/spn-overview/spn-overview-error-state"
import { SpnOverviewTierRing } from "@/components/spn-overview/spn-overview-tier-ring"
import { figmaAssets } from "@/components/dashboard/assets"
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
      className={cn(
        "w-full p-6 text-white relative overflow-hidden md:p-6",
        isEmpty ? "max-w-none md:h-auto py-8" : "max-w-none md:max-w-[572px] md:h-[245px]",
      )}
      style={{ background: "linear-gradient(135deg, #28682fcc, #00543a)" }}
    >
      <img src={figmaAssets.tierRing} alt="ring" className="pointer-events-none absolute right-6 top-6 opacity-10 w-48 h-48 object-contain" />
      {isError ? (
        <SpnOverviewErrorState tone="onDark" className="min-h-45" message="Couldn't load your tier progress." />
        ) : isEmpty ? (
        <div className="flex flex-wrap items-center gap-6 py-2 px-2">
          <img alt="Tier Ring" src={figmaAssets.tierring} className="h-[120px] w-[120px] object-contain" />
          <div className="flex flex-col gap-1.5">
            <span className="text-2xl font-black">Not yet ranked</span>
            <span className="max-w-md text-base font-medium text-white/90">
              Complete your first 25 jobs to unlock Bronze and start earning SPN rewards.
            </span>
          </div>
        </div>
      ) : (
        <div className="mx-auto flex h-full w-full flex-col justify-between opacity-100 md:max-w-[523px] md:py-0.5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span className="text-[10px] font-semibold tracking-wide md:text-[9px] md:tracking-wide">YOUR TIER</span>
            {!isLoading && (
              <div className="flex flex-col items-end gap-1 text-sm font-medium md:text-[9px]">
                <span>Jobs Completed: {tierProgress.jobsCompleted}</span>
                <span>Reward Earnings: {tierProgress.rewardEarnings}</span>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 md:mt-3">
            {isLoading ? (
              <div className="size-28 shrink-0 animate-pulse rounded-full bg-white/15 md:size-30.5" />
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
                <div className="h-7 w-24 animate-pulse rounded bg-white/20 md:h-6 md:w-24" />
                <div className="h-4 w-36 animate-pulse rounded bg-white/20 md:h-3 md:w-32" />
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <span className="text-[32px] leading-none font-black md:text-3xl">{tierProgress.currentTier}</span>
                <span className="text-sm text-white/90 md:text-[9px]">{tierProgress.nextTierCopy}</span>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-2 md:mt-auto">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold md:text-xs md:font-semibold">
                <span>Earnings towards Platinum</span>
                {!isLoading && (
                  <span className="font-extrabold">
                    {tierProgress.earningsCurrent} / {tierProgress.earningsTarget}
                  </span>
                )}
              </div>
              <div className="mt-2.5 md:mt-2">
                <SpnProgressBar
                  percent={isLoading ? 0 : tierProgress.earningsPercent}
                  trackClassName="bg-spn-gold/30"
                  fillClassName="bg-spn-gold"
                  heightClassName="h-3"
                />
              </div>
            </div>
            <p className="text-xs font-semibold">Both job count and earnings must be met to advance.</p>
          </div>

          {mobileStats && !isLoading && (
            <div className="mt-5 flex gap-3 md:hidden">
              {mobileStats.map((stat) => (
                <div
                  key={stat.label}
                  className={cn(
                    "rounded-xl p-4 shadow-sm flex-1 text-center",
                    stat.cardClassName ?? "bg-white",
                  )}
                >
                  <span className="block text-sm font-semibold text-spn-ink/70">{stat.label}</span>
                  <span className="mt-1 block text-base font-bold text-spn-ink">{stat.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </SpnCard>
  )
}
