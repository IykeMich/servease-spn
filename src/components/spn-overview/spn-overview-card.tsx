import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SpnCardProps {
  className?: string
  style?: CSSProperties
  children: ReactNode
}

export function SpnCard({ className, style, children }: SpnCardProps) {
  return (
    <div className={cn("rounded-[20px] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.1)]", className)} style={style}>
      {children}
    </div>
  )
}
