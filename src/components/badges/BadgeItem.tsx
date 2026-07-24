import type { ComponentType } from "react"
import { Lock } from "lucide-react"
import { figmaAssets } from "@/components/dashboard/assets"
import { cn } from "@/lib/utils"

interface BadgeItemProps {
  label: string
  iconSrc?: string
  icon?: ComponentType<{ className?: string; strokeWidth?: number }>
  locked?: boolean
  size?: "sm" | "md"
  className?: string
}

export function BadgeItem({ label, iconSrc, icon: IconComponent, locked = true, size = "md", className }: BadgeItemProps) {
  const isSm = size === "sm"

  return (
    <div className={cn("flex flex-col items-center text-center", className)}>
      <div
        className={cn(
          "relative flex w-full items-center justify-center rounded-[22px] border border-[#b5b5b5] bg-[#e6e6e6]",
          isSm ? "h-[58px] max-w-[72px] rounded-[14px]" : "h-[104px] max-w-[120px] rounded-[22px]",
        )}
      >
        {IconComponent ? (
          <IconComponent className={cn("text-[#555555]", isSm ? "h-[24px] w-[24px]" : "h-[44px] w-[44px]")} strokeWidth={1.5} />
        ) : (
          <img
            alt={label}
            className={cn("object-contain opacity-65", isSm ? "h-[26px] w-[26px]" : "h-[46px] w-[46px]")}
            src={iconSrc ?? figmaAssets.award05}
          />
        )}
        {locked && (
          <div
            className={cn(
              "absolute left-1/2 flex -translate-x-1/2 items-center justify-center rounded-full border border-[#999999] bg-[#e6e6e6] shadow-sm",
              isSm ? "-bottom-2.5 h-5 w-5" : "-bottom-3.5 h-7 w-7",
            )}
          >
            <Lock className={cn("text-[#555555]", isSm ? "h-2.5 w-2.5" : "h-3.5 w-3.5")} strokeWidth={2} />
          </div>
        )}
      </div>
      <span className={cn("font-bold text-[#666666]", isSm ? "mt-3 text-[11px]" : "mt-5 text-[15px]")}>{label}</span>
    </div>
  )
}
