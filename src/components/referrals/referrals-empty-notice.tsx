import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { SpnCard } from "@/components/spn-overview/spn-overview-card"

interface ReferralsEmptyNoticeProps {
  title: string
  description: ReactNode
  centered?: boolean
}

export function ReferralsEmptyNotice({ title, description, centered }: ReferralsEmptyNoticeProps) {
  return (
    <SpnCard className={cn("p-6", centered && "text-center")}>
      <p className="text-base font-bold text-spn-ink">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-spn-ink/70">{description}</p>
    </SpnCard>
  )
}
