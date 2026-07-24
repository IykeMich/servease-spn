import { Briefcase, IdCard } from "lucide-react"
import { cn } from "@/lib/utils"
import type { MilestoneCategoryId } from "@/components/milestones/milestones-mocks"

interface MilestonesTabsProps {
  activeCategory: MilestoneCategoryId
  onCategoryChange: (category: MilestoneCategoryId) => void
}

const milestonesTabs: { id: MilestoneCategoryId; label: string; icon: typeof IdCard }[] = [
  { id: "jobs", label: "Jobs", icon: IdCard },
  { id: "earnings", label: "Earnings", icon: Briefcase },
]

export function MilestonesTabs({ activeCategory, onCategoryChange }: MilestonesTabsProps) {
  return (
    <div className="flex rounded-full border-0 bg-white p-1.5 shadow-[0_5px_15px_0_#0000001A]">
      {milestonesTabs.map((tab) => {
        const isActive = tab.id === activeCategory
        const TabIcon = tab.icon

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onCategoryChange(tab.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-full border-0 px-6 py-3.5 text-sm font-semibold transition-colors active:scale-[0.98]",
              isActive ? "bg-spn-green text-white" : "text-spn-ink hover:bg-black/5",
            )}
          >
            <TabIcon className="size-4" strokeWidth={1.75} />
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
