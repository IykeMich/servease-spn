import { Check, Lock } from "lucide-react"
import { cn } from "@/lib/utils"

interface SpnStatusIconBadgeProps {
  isLocked: boolean
  className?: string
  iconClassName?: string
}

export function SpnStatusIconBadge({ isLocked, className, iconClassName }: SpnStatusIconBadgeProps) {
  const resolvedIconClassName = cn("size-3.5 text-white", iconClassName)

  return (
    <div className={cn("flex shrink-0 items-center justify-center rounded-full", className)}>
      {isLocked ? (
        <Lock className={resolvedIconClassName} strokeWidth={2} />
      ) : (
        <Check className={resolvedIconClassName} strokeWidth={3} />
      )}
    </div>
  )
}
