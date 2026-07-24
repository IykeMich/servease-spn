import type { MilestoneEmptyBanner } from "@/components/milestones/milestones-mocks"

export function MilestonesEmptyBanner({ title, description }: MilestoneEmptyBanner) {
  return (
    <div className="rounded-2xl border border-spn-green/50 bg-spn-green/10 px-6 py-4">
      <p className="text-base font-bold text-spn-ink">{title}</p>
      <p className="mt-1 text-sm text-spn-ink/70">{description}</p>
    </div>
  )
}
