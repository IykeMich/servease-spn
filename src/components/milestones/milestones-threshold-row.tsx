import { Check, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { MilestoneThreshold } from "@/components/milestones/milestones-mocks"

interface MilestonesThresholdRowProps {
  threshold: MilestoneThreshold
}

export function MilestonesThresholdRow({ threshold }: MilestonesThresholdRowProps) {
  const isLocked = threshold.status === "locked"

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-2xl border px-6 py-4",
        isLocked ? "border-black/10 bg-black/[0.02]" : "border-spn-green/20 bg-spn-green/5",
      )}
    >
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-full",
            isLocked ? "bg-spn-ink/30" : "bg-spn-green",
          )}
        >
          {isLocked ? (
            <Lock className="size-3.5 text-white" strokeWidth={2} />
          ) : (
            <Check className="size-3.5 text-white" strokeWidth={3} />
          )}
        </div>
        <div>
          <p className={cn("text-base font-bold", isLocked ? "text-spn-ink/40" : "text-spn-ink")}>{threshold.title}</p>
          <p className={cn("mt-0.5 text-sm", isLocked ? "text-spn-ink/40" : "text-spn-ink/60")}>
            {isLocked ? threshold.subtitle : threshold.achievedDateLabel}
          </p>
        </div>
      </div>
      <span className={cn("shrink-0 text-base font-extrabold", isLocked ? "text-spn-ink/40" : "text-spn-green")}>
        {threshold.rewardAmount}
      </span>
    </div>
  )
}
