import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { figmaAssets } from "@/components/dashboard/assets"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { SpnOverviewErrorState } from "@/components/spn-overview/spn-overview-error-state"
import { SpnStatusIconBadge } from "@/components/spn-overview/spn-status-icon-badge"
import type { SpnClimbTier, SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"

interface SpnOverviewClimbCardProps {
  status: SpnOverviewStatus
  climbTiers: SpnClimbTier[]
}

const spnTierCircleClassName: Record<SpnClimbTier["tier"], string> = {
  Platinum: "bg-spn-ink/60",
  Gold: "bg-spn-gold",
  Silver: "bg-spn-silver",
  Bronze: "bg-spn-bronze",
}

const spnTierTextClassName: Record<SpnClimbTier["tier"], string> = {
  Platinum: "text-spn-ink/30",
  Gold: "text-spn-gold",
  Silver: "text-spn-silver",
  Bronze: "text-spn-bronze",
}

export function SpnOverviewClimbCard({ status, climbTiers }: SpnOverviewClimbCardProps) {
  const isLoading = status === "loading"
  const isEmpty = status === "empty"
  const isError = status === "error"

  const ascendingTiers = [...climbTiers].reverse()

  return (
    <SpnCard className={cn("w-full p-6 md:p-6", isEmpty ? "max-w-none" : "max-w-none md:max-w-[572px]")}>
      <h3 className="text-2xl font-bold text-spn-ink md:text-lg">{isEmpty ? "The Climb" : "Your Climb"}</h3>
      <p className="mt-2 text-lg font-medium text-spn-ink/80 md:mt-1 md:text-base">
        {isEmpty ? "Here's what's ahead as you take on jobs" : "Every completed job moves you up the ladder"}
      </p>

      {isError ? (
        <SpnOverviewErrorState className="min-h-45" message="Couldn't load your climb progress." />
      ) : isEmpty ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {ascendingTiers.map((tier) => (
            <div key={tier.tier} className="rounded-2xl border border-black/10 p-4">
              <img src={figmaAssets.climbLock} alt="Locked" className="size-9 object-contain" />
              <span className="mt-4 block text-sm font-bold text-spn-ink">{tier.tier}</span>
              <span className="mt-1 block text-xs font-medium text-spn-ink/40">{tier.jobsRequirement}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col md:mt-8">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center gap-4 py-2">
                  <div className="size-10 shrink-0 animate-pulse rounded-full bg-black/10 md:size-7.5" />
                  <div className="h-16 flex-1 animate-pulse rounded-3xl bg-black/5 md:h-13 md:rounded-full" />
                </div>
              ))
            : climbTiers.map((tier, index) => (
                <div key={tier.tier}>
                  <div className="flex items-center gap-4 md:gap-4">
                    <SpnStatusIconBadge isLocked={tier.isLocked} className={cn("size-10 md:size-7.5", spnTierCircleClassName[tier.tier])} />
                    <div
                      className={cn(
                        "flex flex-1 flex-col gap-1 rounded-3xl px-6 py-4 md:gap-0.5 md:rounded-full md:px-6 md:py-3",
                        tier.isLocked ? "bg-spn-ink/10" : "bg-[#f6f8f7]",
                      )}
                    >
                      <div className="flex items-center gap-2 md:gap-2">
                        <span className={cn("text-xl font-semibold md:text-sm md:font-medium", spnTierTextClassName[tier.tier])}>{tier.tier}</span>
                        {tier.isCurrent && (
                          <Badge className="rounded-full border border-[#f4c34a]/60 bg-[#fff6dc] px-3 py-1 text-xs font-medium text-[#a37410] md:rounded-lg md:border md:border-spn-ink/60 md:bg-spn-ink/15 md:px-2 md:py-0.5 md:text-[8px] md:text-spn-ink">
                            You are here
                          </Badge>
                        )}
                      </div>
                      <span className={cn("text-base font-medium md:text-xs md:font-medium", tier.isLocked ? "text-spn-ink/30" : "text-spn-ink/80")}>
                        {tier.requirement}
                      </span>
                    </div>
                  </div>
                  {index < climbTiers.length - 1 && (
                    <div
                      className="ml-5 md:ml-4"
                      style={{ height: 40, width: 4, background: "rgba(0,0,0,0.06)" }}
                    />
                  )}
                </div>
              ))}
        </div>
      )}
    </SpnCard>
  )
}
