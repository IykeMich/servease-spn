import {
  ClimbCard,
  NextMilestoneCard,
  ReferralCard,
  StatCard,
  TierCard,
} from "@/components/dashboard/Cards"
import { figmaAssets } from "@/components/dashboard/assets"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { TopNav } from "@/components/dashboard/TopNav"
import { DashboardLayout } from "@/layouts/DashboardLayout"

export function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="flex min-h-screen gap-6">
        <Sidebar />
        <main className="min-w-0 flex-1">
          <TopNav />
          <section className="mb-6">
            <h1 className="font-['Lato',Arial,sans-serif] text-[24px] font-bold text-[#333]">SPN Overview</h1>
            <p className="mt-2 max-w-[780px] text-[18px] font-semibold text-[rgba(51,51,51,0.8)]">
              Your tier, progress, and rewards at a glance.
            </p>
          </section>
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-6">
              <TierCard />
              <div className="grid gap-6 md:grid-cols-2">
                <StatCard icon={figmaAssets.milestoneCard} label="Milestones" value="3 in Progress" variant="white" />
                <StatCard icon={figmaAssets.badgeCard} label="Badges" value="6 Earned" variant="yellow" />
              </div>
              <ClimbCard />
            </div>
            <div className="space-y-6">
              <ReferralCard />
              <NextMilestoneCard />
            </div>
          </div>
        </main>
      </div>
    </DashboardLayout>
  )
}
