import { SpnCard } from "@/components/spn-overview/spn-overview-card"
import { BadgesTile } from "@/components/badges/badges-tile"
import type { BadgeSectionData } from "@/components/badges/badges-mocks"

interface BadgesSectionProps {
  section: BadgeSectionData
}

export function BadgesSection({ section }: BadgesSectionProps) {
  return (
    <SpnCard className="p-8">
      <h2 className="text-lg font-bold text-spn-ink">{section.title}</h2>
      <div className="mt-5 flex flex-wrap gap-10.5">
        {section.items.map((item) => (
          <BadgesTile key={item.id} item={item} />
        ))}
      </div>
    </SpnCard>
  )
}
