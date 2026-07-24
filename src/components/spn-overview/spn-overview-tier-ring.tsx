import type { ReactNode } from "react"
import { figmaAssets } from "@/components/dashboard/assets"
import { cn } from "@/lib/utils"

interface SpnOverviewTierRingProps {
  percent?: number
  arcColor?: string
  trackColor?: string
  innerClassName?: string
  children: ReactNode
}

export function SpnOverviewTierRing({ innerClassName, children }: SpnOverviewTierRingProps) {
  return (
    <div className="relative h-[122px] w-[122px] shrink-0">
      <img alt="Tier Ring" src={figmaAssets.tierRing} className="h-full w-full object-contain" />
      <div className={cn("absolute inset-[22px] flex flex-col items-center justify-center gap-0.5 rounded-full", innerClassName)}>
        {children}
      </div>
    </div>
  )
}
