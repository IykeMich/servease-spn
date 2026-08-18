import { useState, useContext } from "react"
import { Menu, BadgeCheck, Briefcase, Wallet } from "lucide-react"
import { BadgeItem } from "@/components/badges/BadgeItem"
import type { BadgeItemProps } from "@/components/badges/BadgeItem"
import { DashboardLayout, DashboardLayoutContext } from "@/layouts/DashboardLayout"
import { TopNav } from "@/components/dashboard/TopNav"
import { figmaAssets } from "@/components/dashboard/assets"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import { SpnOverviewDevStateSwitcher } from "@/components/spn-overview/spn-overview-dev-state-switcher"
import type { SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"

const tierBadges = [
  {
    label: "Bronze",
    sublabel: "May 2025",
    isEarned: true,
    badgeColor: "bg-[#fff6ee] border-[#e8a060]",
    textColor: "text-[#c97c3a]",
    iconSrc: figmaAssets.awardCheckmark,
    iconWidth: 71,
    iconHeight: 79,
  },
  {
    label: "Silver",
    sublabel: "Dec 2025",
    isEarned: true,
    badgeColor: "bg-[#f5f5f5] border-[#c0c0c0]",
    textColor: "text-[#8a8a8a]",
    iconSrc: figmaAssets.awardCheckmark,
    iconWidth: 71,
    iconHeight: 79,
  },
  {
    label: "Gold",
    sublabel: "April 2026",
    isEarned: true,
    badgeColor: "bg-[#fffbee] border-[#e8c54a]",
    textColor: "text-[#c9a200]",
    iconSrc: figmaAssets.awardCheckmark,
    iconWidth: 71,
    iconHeight: 79,
  },
  {
    label: "Platinum",
    isEarned: false,
    iconSrc: figmaAssets.awardCheckmark,
    iconWidth: 71,
    iconHeight: 79,
  },
]

const earnedMilestones = [
  { label: "100 Jobs", sublabel: "March 2025", icon: Briefcase, isEarned: true, badgeColor: "bg-[#eff9f6] border-[#5bbeaa]", textColor: "text-[#0b7a5f]" },
  { label: "₦1M", sublabel: "June 2025", icon: Wallet, isEarned: true, badgeColor: "bg-[#eff9f6] border-[#5bbeaa]", textColor: "text-[#0b7a5f]" },
  { label: "200 Jobs", sublabel: "March 2026", icon: Briefcase, isEarned: true, badgeColor: "bg-[#eff9f6] border-[#5bbeaa]", textColor: "text-[#0b7a5f]" },
  { label: "₦10M", sublabel: "June 2026", icon: Wallet, isEarned: true, badgeColor: "bg-[#eff9f6] border-[#5bbeaa]", textColor: "text-[#0b7a5f]" },
]

const lockedMilestones = [
  { label: "500 Jobs", icon: Briefcase, isEarned: false },
  { label: "₦50M", icon: Wallet, isEarned: false },
  { label: "₦100M", icon: Wallet, isEarned: false },
]

const specialBadges: BadgeItemProps[] = [
  {
    label: "Verified Provider",
    sublabel: "Jan 2025",
    icon: BadgeCheck,
    isEarned: true,
    badgeColor: "bg-[#eff9f6] border-[#5bbeaa]",
    textColor: "text-[#0b7a5f]",
    cardWidth: 71,
    cardHeight: 68.67,
    iconWidth: 34,
    iconHeight: 34,
  },
  {
    label: "Ambassador",
    iconSrc: figmaAssets.sketch,
    isEarned: false,
    cardWidth: 71,
    cardHeight: 68.67,
    iconWidth: 34,
    iconHeight: 34,
  },
]

export default function BadgesView() {
  const [status, setStatus] = useState<SpnOverviewStatus>("loaded")
  const layoutContext = useContext(DashboardLayoutContext)

  return (
    <DashboardLayout>
      <div className="min-w-0">
        {/* ========== Desktop TopNav + Header (md and above) ========== */}
        <div className="hidden md:block">
          <TopNav />

          <div className="mb-6 mt-6 flex items-center justify-between">
            <div>
              <h1 className="font-['Lato',Arial,sans-serif] text-[24px] font-bold text-[#333]">Badges</h1>
              <p className="mt-2 max-w-[780px] text-[18px] font-semibold text-[rgba(51,51,51,0.8)]">
                Every achievement you have unlocked on Servease
              </p>
            </div>
            <SpnOverviewDevStateSwitcher status={status} onStatusChange={setStatus} />
          </div>

          {status === "error" ? (
            <SpnFullErrorState
              title="Couldn't load badges"
              descriptionLines={["Check your connection and try again.", "Badges you've already earned are safe."]}
              onRetry={() => setStatus("loaded")}
            />
          ) : (
            <>
              <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-[#eff8f1] px-4 py-3 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.05)]">
                <img alt="Award" className="h-[18px] w-[18px]" src={figmaAssets.award01} />
                <span className="text-[14px] font-semibold text-[#0b7a5f]">0 / 13 Badges</span>
              </div>

              <div className="space-y-6">
                <section className="w-full max-w-[417px] min-h-[141px] rounded-[20px] bg-white p-4 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)] opacity-100">
                  <h2 className="text-[16px] font-bold text-[#333]">Tier Badges</h2>
                  <div className="mt-3 grid grid-cols-4 gap-3">
                    {tierBadges.map((item) => (
                      <BadgeItem
                        key={item.label}
                        label={item.label}
                        sublabel={item.sublabel}
                        size="sm"
                        isEarned={item.isEarned}
                        badgeColor={item.badgeColor}
                        textColor={item.textColor}
                        iconSrc={(item as any).iconSrc}
                      />
                    ))}
                  </div>
                </section>

                <section className="w-full max-w-[749px] min-h-[143px] rounded-[20px] bg-white p-4 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)] opacity-100">
                  <h2 className="text-[16px] font-bold text-[#333]">Milestones Earned</h2>
                  <div className="mt-3 grid grid-cols-7 gap-3">
                    {[...earnedMilestones, ...lockedMilestones].map((item) => {
                      const castItem = item as {
                        label: string
                        sublabel?: string
                        icon: any
                        isEarned: boolean
                        badgeColor?: string
                        textColor?: string
                      }
                      return (
                        <BadgeItem
                          key={castItem.label}
                          label={castItem.label}
                          sublabel={castItem.sublabel}
                          icon={castItem.icon}
                          size="sm"
                          isEarned={castItem.isEarned}
                          badgeColor={castItem.badgeColor}
                          textColor={castItem.textColor}
                        />
                      )
                    })}
                  </div>
                </section>

                <section className="w-full max-w-[269px] min-h-[144px] rounded-[20px] bg-white p-4 shadow-[0px_5px_20.9px_0px_rgba(0,0,0,0.1)] opacity-100">
                  <h2 className="text-[16px] font-bold text-[#333]">Special</h2>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {specialBadges.map((item) => (
                      <BadgeItem
                        key={item.label}
                        label={item.label}
                        sublabel={item.sublabel}
                        icon={item.icon}
                        iconSrc={item.iconSrc}
                        size="sm"
                        isEarned={item.isEarned}
                        locked={item.locked}
                        badgeColor={item.badgeColor}
                        textColor={item.textColor}
                        iconWidth={item.iconWidth}
                        iconHeight={item.iconHeight}
                        cardWidth={item.cardWidth}
                        cardHeight={item.cardHeight}
                        hideCard={item.hideCard}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}
        </div>

        {/* ========== Mobile Layout (below md) ========== */}
        <div className="md:hidden">
          {/* Mobile header: hamburger menu + Badges */}
          <div className="mb-8 mt-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open menu"
                onClick={layoutContext?.openSidebar}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#0b7a5f] bg-white shadow-sm"
              >
                <Menu className="size-5 text-[#0b7a5f]" strokeWidth={1.5} />
              </button>
              <h1 className="font-['Lato',Arial,sans-serif] text-[28px] font-bold text-spn-ink">Badges</h1>
            </div>
          </div>

          {status === "error" ? (
            <SpnFullErrorState
              title="Couldn't load badges"
              descriptionLines={["Check your connection and try again.", "Badges you've already earned are safe."]}
              onRetry={() => setStatus("loaded")}
            />
          ) : (
            <>
              {/* Progress pill: full width on mobile, 8/13 badge count */}
              <div className="mb-6 flex w-full items-center gap-4 rounded-full bg-[#e7f4ec] px-6 py-5">
                <BadgeCheck className="h-7 w-7 shrink-0 text-[#0b7a5f]" strokeWidth={2} />
                <span className="text-xl font-bold text-[#0b7a5f]">8 / 13 Badges</span>
              </div>

              <div className="flex flex-col gap-6">
                {/* ===== Tier Badges ===== */}
                <section className="w-full rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(16,24,40,0.06)]">
                  <h2 className="text-xl font-bold text-spn-ink">Tier Badges</h2>
                  <div className="mt-5 grid grid-cols-4 gap-4">
                    {tierBadges.map((item) => (
                      <BadgeItem
                        key={item.label}
                        label={item.label}
                        sublabel={item.sublabel}
                        size="sm"
                        isEarned={item.isEarned}
                        badgeColor={item.badgeColor}
                        textColor={item.textColor}
                        iconSrc={(item as any).iconSrc}
                      />
                    ))}
                  </div>
                </section>

                {/* ===== Milestones Earned ===== */}
                <section className="w-full rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(16,24,40,0.06)]">
                  <h2 className="text-xl font-bold text-spn-ink">Milestones Earned</h2>
                  <div className="mt-5 grid grid-cols-4 gap-4">
                    {earnedMilestones.map((item) => (
                      <BadgeItem
                        key={item.label}
                        label={item.label}
                        sublabel={item.sublabel}
                        icon={item.icon}
                        size="sm"
                        isEarned={item.isEarned}
                        badgeColor={item.badgeColor}
                        textColor={item.textColor}
                      />
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-4 gap-4">
                    {lockedMilestones.map((item) => (
                      <BadgeItem
                        key={item.label}
                        label={item.label}
                        icon={item.icon}
                        size="sm"
                        isEarned={item.isEarned}
                      />
                    ))}
                  </div>
                </section>

                {/* ===== Special Badges ===== */}
                <section className="w-full rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(16,24,40,0.06)]">
                  <h2 className="text-xl font-bold text-spn-ink">Special Badges</h2>
                  <div className="mt-5 grid grid-cols-4 gap-4">
                    {specialBadges.map((item) => (
                      <BadgeItem
                        key={item.label}
                        label={item.label}
                        sublabel={item.sublabel}
                        icon={item.icon}
                        iconSrc={item.iconSrc}
                        size="sm"
                        isEarned={item.isEarned}
                        locked={item.locked}
                        badgeColor={item.badgeColor}
                        textColor={item.textColor}
                        iconWidth={item.iconWidth}
                        iconHeight={item.iconHeight}
                        cardWidth={item.cardWidth}
                        cardHeight={item.cardHeight}
                        hideCard={item.hideCard}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
