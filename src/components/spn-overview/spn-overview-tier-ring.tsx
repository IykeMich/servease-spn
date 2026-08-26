import type { ReactNode } from "react"
import { figmaAssets } from "@/components/dashboard/assets"
import { cn } from "@/lib/utils"

interface SpnOverviewTierRingProps {
  percent?: number
  arcColor?: string
  trackColor?: string
  innerClassName?: string
  size?: number
  isGreyedOut?: boolean
  children: ReactNode
}

export function SpnOverviewTierRing({ innerClassName, size = 96, isGreyedOut = false, children }: SpnOverviewTierRingProps) {
  const insetPx = Math.round(size * (22 / 122))

  return (
    <div className="relative shrink-0" style={{ width: `${size}px`, height: `${size}px` }}>
      <img
        alt="Tier Ring"
        src={figmaAssets.tierRing}
        className={cn("h-full w-full object-contain", isGreyedOut && "grayscale opacity-60")}
      />
      <div
        className={cn("absolute flex flex-col items-center justify-center gap-0.5 rounded-full", innerClassName)}
        style={{ inset: `${insetPx}px` }}
      >
        {children}
      </div>
    </div>
  )
}
