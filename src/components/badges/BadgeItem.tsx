import type { ComponentType } from "react"
import { figmaAssets } from "@/components/dashboard/assets"
import { cn } from "@/lib/utils"
import { Lock } from "lucide-react"

export interface BadgeItemProps {
  label: string
  iconSrc?: string
  icon?: ComponentType<{ className?: string; strokeWidth?: number; style?: React.CSSProperties }>
  locked?: boolean
  isEarned?: boolean
  /** Tailwind classes for the card background and border when earned, e.g. "bg-orange-50 border-orange-300" */
  badgeColor?: string
  /** Tailwind text color class for the icon and label when earned, e.g. "text-orange-400" */
  textColor?: string
  sublabel?: string
  size?: "sm" | "md"
  className?: string
  iconWidth?: number
  iconHeight?: number
  cardWidth?: number | string
  cardHeight?: number | string
  hideCard?: boolean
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
  iconWidth,
  iconHeight,
  cardWidth,
  cardHeight,
  hideCard = false,
}: BadgeItemProps) {
  const isSm = size === "sm"

  // If locked is not explicitly passed, derive from isEarned
  const isLocked = locked !== undefined ? locked : !isEarned

  const hasCustomCardDimensions = cardWidth !== undefined || cardHeight !== undefined
  const cardBase = "relative flex items-center justify-center border"
  const cardSize = hasCustomCardDimensions
    ? "rounded-[14px]"
    : isSm
      ? "w-full aspect-square h-auto max-w-[72px] md:h-[58px] rounded-[12px] md:rounded-[14px]"
      : "w-full aspect-square h-auto max-w-[120px] md:h-[104px] rounded-[18px] md:rounded-[22px]"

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

  // Determine icon dimensions
  const shouldUseCustomDimensions = iconWidth !== undefined && iconHeight !== undefined
  let iconDimensions = ""
  if (!shouldUseCustomDimensions) {
    if (isSm) {
      iconDimensions = "h-[28px] w-[28px] md:h-[26px] md:w-[26px]"
    } else {
      iconDimensions = "h-[48px] w-[48px] md:h-[46px] md:w-[46px]"
    }
  }

  const iconElement = IconComponent ? (
    <IconComponent
      className={cn(
        iconColor,
        shouldUseCustomDimensions
          ? ""
          : isSm
            ? "h-[26px] w-[26px] md:h-[24px] md:w-[24px]"
            : "h-[46px] w-[46px] md:h-[44px] md:w-[44px]",
      )}
      style={
        shouldUseCustomDimensions
          ? {
              width: typeof iconWidth === "number" ? `${iconWidth}px` : iconWidth,
              height: typeof iconHeight === "number" ? `${iconHeight}px` : iconHeight,
            }
          : undefined
      }
      strokeWidth={1.5}
    />
  ) : (
    <img
      alt={label}
      className={cn(
        "object-contain",
        isEarned ? "opacity-100" : "opacity-65",
        iconDimensions,
      )}
      style={
        shouldUseCustomDimensions
          ? {
              width: typeof iconWidth === "number" ? `${iconWidth}px` : iconWidth,
              height: typeof iconHeight === "number" ? `${iconHeight}px` : iconHeight,
            }
          : undefined
      }
      src={iconSrc ?? figmaAssets.award05}
    />
  )

  const lockElement = isLocked && (
    <div
      className={cn(
        "absolute left-1/2 flex -translate-x-1/2 items-center justify-center rounded-full border border-[#999999] bg-[#e6e6e6] shadow-sm",
        isSm ? "-bottom-2.5 h-5 w-5" : "-bottom-3.5 h-7 w-7",
      )}
    >
      <Lock className={cn("text-[#555555]", isSm ? "h-2.5 w-2.5" : "h-3.5 w-3.5")} strokeWidth={2} />
    </div>
  )

  return (
    <div className={cn("flex flex-col items-center text-center w-full", className)}>
      {hideCard ? (
        <div className="relative">
          {iconElement}
          {lockElement}
        </div>
      ) : (
        <div
          className={cn(cardBase, cardSize, cardColor)}
          style={
            hasCustomCardDimensions
              ? {
                  width: typeof cardWidth === "number" ? `${cardWidth}px` : cardWidth,
                  height: typeof cardHeight === "number" ? `${cardHeight}px` : cardHeight,
                }
              : undefined
          }
        >
          {iconElement}
          {lockElement}
        </div>
      )}
      <span className={cn("font-bold", labelColor, isSm ? "mt-3 text-[13px] md:text-[11px]" : "mt-5 text-[16px] md:text-[15px]")}>{label}</span>
      {sublabel && (
        <span className={cn("font-normal text-[#888888]", isSm ? "mt-1 text-[12px] md:mt-0.5 md:text-[10px]" : "mt-1 text-[13px] md:text-[12px]")}>
          {sublabel}
        </span>
      )}
    </div>
  )
}
