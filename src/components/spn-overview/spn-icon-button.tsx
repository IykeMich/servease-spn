import type { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SpnIconButtonProps {
  icon: LucideIcon
  ariaLabel: string
  onClick?: () => void
  variant?: "tinted" | "subtle"
  size?: "sm" | "md" | "lg"
  roundedClassName?: string
  className?: string
  iconClassName?: string
}

const spnIconButtonSizeClassName: Record<NonNullable<SpnIconButtonProps["size"]>, string> = {
  sm: "size-8",
  md: "size-11",
  lg: "size-14",
}

export function SpnIconButton({
  icon: Icon,
  ariaLabel,
  onClick,
  variant = "tinted",
  size = "md",
  roundedClassName = "rounded-lg",
  className,
  iconClassName,
}: SpnIconButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        spnIconButtonSizeClassName[size],
        roundedClassName,
        "transition-colors active:scale-95",
        variant === "tinted"
          ? "border border-spn-green/50 bg-spn-green/10 hover:bg-spn-green/20"
          : "text-spn-ink hover:bg-black/5",
        className,
      )}
    >
      <Icon className={cn("size-5", iconClassName)} strokeWidth={1.75} />
    </Button>
  )
}
