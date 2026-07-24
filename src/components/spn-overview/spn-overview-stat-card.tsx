import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import type { SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"

interface SpnOverviewStatCardProps {
  status: SpnOverviewStatus
  icon?: LucideIcon
  imageSrc?: string
  iconClassName?: string
  cardClassName?: string
  label: string
  value: string
  emptyValue: string
}

export function SpnOverviewStatCard({
  status,
  icon: StatIcon,
  imageSrc,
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
    <SpnCard className={cn("flex-1 p-5 lg:h-[180px] w-full max-w-[232px]", cardClassName)}>
      {imageSrc ? (
        <img alt="" src={imageSrc} className={cn("h-[30px] w-[30px] object-contain", iconClassName)} />
      ) : StatIcon ? (
        <StatIcon className={cn("size-7.5", iconClassName)} strokeWidth={1.75} />
      ) : null}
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
