import { cn } from "@/lib/utils"
import { SpnStatusIconBadge } from "@/components/spn-overview/spn-status-icon-badge"
import type { BadgeItem } from "@/components/badges/badges-mocks"

interface BadgesTileProps {
  item: BadgeItem
}

export function BadgesTile({ item }: BadgesTileProps) {
  const { label, icon: Icon, achieved, accentColor, dateLabel } = item

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative">
        <div
          className="flex size-18 items-center justify-center rounded-2xl"
          style={{ backgroundColor: achieved ? `${accentColor}1a` : "#e0e0e0" }}
        >
          <Icon className="size-8" strokeWidth={1.75} style={{ color: achieved ? accentColor : "#33333399" }} />
        </div>
        {!achieved && (
          <SpnStatusIconBadge
            isLocked
            className="absolute -bottom-1 -right-1 size-5.5 bg-black/20"
            iconClassName="size-3"
          />
        )}
      </div>

      <div>
        <p
          className={cn("text-sm font-bold", !achieved && "text-spn-ink/60")}
          style={achieved ? { color: accentColor } : undefined}
        >
          {label}
        </p>
        {achieved && dateLabel && <p className="mt-0.5 text-sm text-spn-ink/60">{dateLabel}</p>}
      </div>
    </div>
  )
}
