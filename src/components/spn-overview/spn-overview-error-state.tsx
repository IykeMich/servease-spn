import { AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

interface SpnOverviewErrorStateProps {
  message?: string
  className?: string
  tone?: "default" | "onDark"
}

export function SpnOverviewErrorState({
  message = "Couldn't load this data. Please try again.",
  className,
  tone = "default",
}: SpnOverviewErrorStateProps) {
  return (
    <div className={cn("flex flex-1 flex-col items-center justify-center gap-2 py-4 text-center", className)}>
      <AlertTriangle
        className={cn("size-5", tone === "onDark" ? "text-white" : "text-red-500")}
        strokeWidth={1.75}
      />
      <p className={cn("text-sm font-medium", tone === "onDark" ? "text-white/80" : "text-spn-ink/70")}>{message}</p>
    </div>
  )
}
