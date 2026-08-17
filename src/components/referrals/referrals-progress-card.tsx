import { Diamond } from "lucide-react"
import { cn } from "@/lib/utils"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import type { SpnReferralProgress } from "@/components/spn-overview/spn-overview-mocks"

interface ReferralsProgressCardProps {
  progress: SpnReferralProgress
}

export function ReferralsProgressCard({ progress }: ReferralsProgressCardProps) {
  return (
    <SpnCard className="p-6">
      <p className="text-base font-bold text-spn-ink">{progress.referralsMade} Referrals Made</p>
      <p className="mt-1 text-sm text-spn-ink">{progress.nextRewardCopy}</p>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {progress.milestones.map((milestone, index) => {
          const isLast = index === progress.milestones.length - 1

          return (
            <div key={milestone.threshold}>
              <div className={cn("h-2.5 rounded-full", milestone.achieved ? "bg-spn-green" : "bg-spn-green/25")} />
              <div className="mt-2 flex items-center gap-1 text-sm font-semibold text-spn-ink/65">
                {isLast && <Diamond className="size-3.5 text-spn-ink/50" strokeWidth={1.75} />}
                <span>{milestone.threshold}</span>
              </div>
            </div>
          )
        })}
      </div>
    </SpnCard>
  )
}
