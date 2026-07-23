import type { ComponentProps } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SpnButtonProps extends ComponentProps<"button"> {
  variant?: "solid" | "outline"
}

export function SpnButton({ variant = "solid", className, ...props }: SpnButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      className={cn(
        "h-auto w-full rounded-lg text-sm font-semibold transition-colors active:scale-[0.98]",
        variant === "solid"
          ? "bg-spn-green text-white hover:bg-spn-green-dark"
          : "border border-spn-green bg-transparent text-spn-green hover:bg-spn-green/10",
        className,
      )}
      {...props}
    />
  )
}
