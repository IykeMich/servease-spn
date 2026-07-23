import type { ReactNode } from "react"
import { RadialBar, RadialBarChart, PolarAngleAxis } from "recharts"
import { cn } from "@/lib/utils"

interface SpnOverviewTierRingProps {
  percent: number
  arcColor: string
  trackColor: string
  innerClassName?: string
  children: ReactNode
}

export function SpnOverviewTierRing({ percent, arcColor, trackColor, innerClassName, children }: SpnOverviewTierRingProps) {
  return (
    <div className="relative size-30.5 shrink-0">
      <RadialBarChart
        width={122}
        height={122}
        cx="50%"
        cy="50%"
        innerRadius="72%"
        outerRadius="100%"
        barSize={16}
        startAngle={90}
        endAngle={-270}
        data={[{ value: percent }]}
      >
        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} axisLine={false} />
        <RadialBar dataKey="value" cornerRadius={30} fill={arcColor} background={{ fill: trackColor }} isAnimationActive={false} />
      </RadialBarChart>
      <div className={cn("absolute inset-4 flex flex-col items-center justify-center gap-0.5 rounded-full", innerClassName)}>
        {children}
      </div>
    </div>
  )
}
