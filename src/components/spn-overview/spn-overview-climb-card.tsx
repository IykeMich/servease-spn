import { Check, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { SpnOverviewErrorState } from "@/components/spn-overview/spn-overview-error-state"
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
    <SpnCard className="flex-1 p-5 sm:p-8">
      <h3 className="text-lg font-bold text-spn-ink">{isEmpty ? "The Climb" : "Your Climb"}</h3>
      <p className="mt-1 text-base font-medium text-spn-ink/80">
        {isEmpty ? "Here's what's ahead as you take on jobs" : "Every completed job moves you up the ladder"}
      </p>

      {isError ? (
        <SpnOverviewErrorState className="min-h-45" message="Couldn't load your climb progress." />
      ) : isEmpty ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {ascendingTiers.map((tier) => (
            <div key={tier.tier} className="rounded-2xl border border-black/10 p-4">
              <div className="flex size-9 items-center justify-center rounded-full bg-spn-ink/15">
                <Lock className="size-4 text-spn-ink/50" strokeWidth={2} />
              </div>
              <span className="mt-4 block text-sm font-bold text-spn-ink">{tier.tier}</span>
              <span className="mt-1 block text-xs font-medium text-spn-ink/40">{tier.jobsRequirement}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center gap-4 py-2">
                  <div className="size-7.5 shrink-0 animate-pulse rounded-full bg-black/10" />
                  <div className="h-13 flex-1 animate-pulse rounded-full bg-black/5" />
                </div>
              ))
            : climbTiers.map((tier, index) => (
                <div key={tier.tier}>
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "flex size-7.5 shrink-0 items-center justify-center rounded-full",
                        spnTierCircleClassName[tier.tier],
                      )}
                    >
                      {tier.isLocked ? (
                        <Lock className="size-3.5 text-white" strokeWidth={2} />
                      ) : (
                        <Check className="size-3.5 text-white" strokeWidth={3} />
                      )}
                    </div>
                    <div
                      className={cn(
                        "flex flex-1 flex-col gap-0.5 rounded-full px-6 py-3",
                        tier.isLocked ? "bg-spn-ink/10" : "bg-[#f6f8f7]",
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span className={cn("text-sm font-medium", spnTierTextClassName[tier.tier])}>{tier.tier}</span>
                        {tier.isCurrent && (
                          <span className="rounded-lg border border-spn-ink/60 bg-spn-ink/15 px-2 py-0.5 text-[8px] font-medium text-spn-ink">
                            You are here
                          </span>
                        )}
                      </div>
                      <span className={cn("text-xs font-medium", tier.isLocked ? "text-spn-ink/30" : "text-spn-ink/80")}>
                        {tier.requirement}
                      </span>
                    </div>
                  </div>
                  {index < climbTiers.length - 1 && <div className="ml-3.75 h-6 w-px bg-black/15" />}
                </div>
              ))}
        </div>
      )}
    </SpnCard>
  )
}
