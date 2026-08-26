import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SpnCardProps {
  className?: string
  style?: CSSProperties
  children: ReactNode
}

export function SpnCard({ className, style, children }: SpnCardProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] bg-white shadow-[0_10px_30px_rgba(16,24,40,0.06)]",
        className,
      )}
      style={style}
    >
      {children}
    </div>
  )
}
