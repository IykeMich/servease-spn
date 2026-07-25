import type { ComponentType } from "react"
import { figmaAssets } from "@/components/dashboard/assets"
import { cn } from "@/lib/utils"
import { Lock } from "lucide-react"

interface BadgeItemProps {
  label: string
  iconSrc?: string
  icon?: ComponentType<{ className?: string; strokeWidth?: number }>
  locked?: boolean
  isEarned?: boolean
  /** Tailwind classes for the card background and border when earned, e.g. "bg-orange-50 border-orange-300" */
  badgeColor?: string
  /** Tailwind text color class for the icon and label when earned, e.g. "text-orange-400" */
  textColor?: string
  sublabel?: string
  size?: "sm" | "md"
  className?: string
}

export function BadgeItem({
  label,
  iconSrc,
  icon: IconComponent,
  locked,
  isEarned = false,
  badgeColor,
  textColor,
  sublabel,
  size = "md",
  className,
}: BadgeItemProps) {
  const isSm = size === "sm"

  // If locked is not explicitly passed, derive from isEarned
  const isLocked = locked !== undefined ? locked : !isEarned

  const cardBase = "relative flex w-full aspect-square items-center justify-center border"
  const cardSize = isSm
    ? "h-auto max-w-[72px] md:h-[58px] rounded-[12px] md:rounded-[14px]"
    : "h-auto max-w-[120px] md:h-[104px] rounded-[18px] md:rounded-[22px]"

  // Earned: use provided badgeColor (bg + border), else default green
  // Locked: always grey
  const cardColor = isEarned
    ? (badgeColor ?? "bg-[#eff8f5] border-[#5bb5a2]")
    : "bg-[#e6e6e6] border-[#b5b5b5]"

  const iconColor = isEarned
    ? (textColor ?? "text-[#0b7a5f]")
    : "text-[#555555]"

  const labelColor = isEarned
    ? (textColor ?? "text-[#0b7a5f]")
    : "text-[#666666]"

  return (
    <div className={cn("flex flex-col items-center text-center w-full", className)}>
      <div className={cn(cardBase, cardSize, cardColor)}>
        {IconComponent ? (
          <IconComponent
            className={cn(iconColor, isSm ? "h-[26px] w-[26px] md:h-[24px] md:w-[24px]" : "h-[46px] w-[46px] md:h-[44px] md:w-[44px]")}
            strokeWidth={1.5}
          />
        ) : (
          <img
            alt={label}
            className={cn(
              "object-contain",
              isEarned ? "opacity-100" : "opacity-65",
              isSm ? "h-[28px] w-[28px] md:h-[26px] md:w-[26px]" : "h-[48px] w-[48px] md:h-[46px] md:w-[46px]",
            )}
            src={iconSrc ?? figmaAssets.award05}
          />
        )}
        {isLocked && (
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
      <span className={cn("font-bold", labelColor, isSm ? "mt-3 text-[13px] md:text-[11px]" : "mt-5 text-[16px] md:text-[15px]")}>{label}</span>
      {sublabel && (
        <span className={cn("font-normal text-[#888888]", isSm ? "mt-1 text-[12px] md:mt-0.5 md:text-[10px]" : "mt-1 text-[13px] md:text-[12px]")}>
          {sublabel}
        </span>
      )}
    </div>
  )
}