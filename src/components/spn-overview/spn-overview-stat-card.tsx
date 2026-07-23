import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import type { SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"

interface SpnOverviewStatCardProps {
  status: SpnOverviewStatus
  icon: LucideIcon
  iconClassName?: string
  cardClassName?: string
  label: string
  value: string
  emptyValue: string
}

export function SpnOverviewStatCard({
  status,
  icon: StatIcon,
  iconClassName,
  cardClassName,
  label,
  value,
  emptyValue,
}: SpnOverviewStatCardProps) {
  const isLoading = status === "loading"
  const isEmpty = status === "empty"
  const isError = status === "error"

  return (
    <SpnCard className={cn("flex-1 p-5 sm:p-8", cardClassName)}>
      <StatIcon className={cn("size-7.5", iconClassName)} strokeWidth={1.75} />
      <div className="mt-6 flex flex-col gap-2.5 sm:mt-8">
        <span className="text-base font-semibold text-spn-ink/80">{label}</span>
        {isLoading ? (
          <div className="h-9 w-20 animate-pulse rounded bg-black/10" />
        ) : isError ? (
          <span className="text-sm font-semibold text-red-500">Unable to load</span>
        ) : (
          <span className="text-2xl font-black text-spn-ink">{isEmpty ? emptyValue : value}</span>
        )}
      </div>
    </SpnCard>
  )
}
