import { cn } from "@/lib/utils"

interface SpnProgressBarProps {
  percent: number
  trackClassName?: string
  fillClassName?: string
  heightClassName?: string
}

export function SpnProgressBar({
  percent,
  trackClassName,
  fillClassName,
  heightClassName = "h-2.5",
}: SpnProgressBarProps) {
  const clampedPercent = Math.min(100, Math.max(0, percent))

  return (
    <div className={cn("w-full rounded-full", heightClassName, trackClassName ?? "bg-spn-green/30")}>
      <div
        className={cn("h-full rounded-full transition-[width]", fillClassName ?? "bg-spn-green")}
        style={{ width: `${clampedPercent}%` }}
      />
    </div>
  )
}
