import { Briefcase, Wallet } from "lucide-react"
import { BadgeItem } from "@/components/badges/BadgeItem"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import { TopNav } from "@/components/dashboard/TopNav"
import { figmaAssets } from "@/components/dashboard/assets"

const badgeItems = [
  { label: "Bronze" },
  { label: "Silver" },
  { label: "Gold" },
  { label: "Platinum" },
]

const milestoneItems = [
  { label: "100 Jobs", icon: Briefcase },
  { label: "₦1M", icon: Wallet },
  { label: "200 Jobs", icon: Briefcase },
  { label: "₦10M", icon: Wallet },
  { label: "500 Jobs", icon: Briefcase },
  { label: "₦50M", icon: Wallet },
  { label: "₦100M", icon: Wallet },
]

const specialItems = [
  { label: "Verified Provider" },
  { label: "Ambassador" },
]

export default function BadgesView() {
  return (
    <DashboardLayout>
      <div className="min-w-0">
        <TopNav />

        <section className="mb-6 mt-6">
          <h1 className="font-['Lato',Arial,sans-serif] text-[24px] font-bold text-[#333]">Badges</h1>
          <p className="mt-2 max-w-[780px] text-[18px] font-semibold text-[rgba(51,51,51,0.8)]">
            Every achievement you have unlocked on Servease
          </p>
        </section>

        <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-[#eff8f1] px-4 py-3 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.05)]">
          <img alt="Award" className="h-[18px] w-[18px]" src={figmaAssets.award01} />
          <span className="text-[14px] font-semibold text-[#0b7a5f]">0 / 13 Badges</span>
        </div>

        <div className="space-y-6">
          <section className="w-full max-w-[417px] min-h-[141px] rounded-[20px] bg-white p-4 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)] opacity-100">
            <h2 className="text-[16px] font-bold text-[#333]">Tier Badges</h2>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {badgeItems.map((item) => (
                <BadgeItem key={item.label} label={item.label} size="sm" />
              ))}
            </div>
          </section>

          <section className="w-full max-w-[749px] min-h-[143px] rounded-[20px] bg-white p-4 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)] opacity-100">
            <h2 className="text-[16px] font-bold text-[#333]">Milestones Earned</h2>
            <div className="mt-3 grid grid-cols-7 gap-3">
              {milestoneItems.map((item) => (
                <BadgeItem key={item.label} label={item.label} icon={item.icon} size="sm" />
              ))}
            </div>
          </section>

          <section className="w-full max-w-[269px] min-h-[144px] rounded-[20px] bg-white p-4 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)] opacity-100">
            <h2 className="text-[16px] font-bold text-[#333]">Special</h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {specialItems.map((item) => (
                <BadgeItem key={item.label} label={item.label} size="sm" />
              ))}
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  )
}
