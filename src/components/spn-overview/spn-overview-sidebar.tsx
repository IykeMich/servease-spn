import { useNavigate } from "react-router"
import { Award, ChevronsUpDown, LayoutGrid, Medal, Share2, BarChart3, Star, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { SpnIconButton } from "@/components/spn-overview/spn-icon-button"
import { SpnAvatarInitials } from "@/components/spn-overview/spn-avatar-initials"
import { SpnServeaseLogo } from "@/components/spn-overview/spn-servease-logo"
import { SpnAccountMenu } from "@/components/spn-overview/spn-account-menu"
import type { SpnProviderProfile } from "@/components/spn-overview/spn-overview-mocks"

interface SpnNavItem {
  label: string
  icon: typeof LayoutGrid
  path?: string
}

const spnNavItems: SpnNavItem[] = [
  { label: "Overview", icon: LayoutGrid, path: "/overview" },
  { label: "Milestones", icon: Award, path: "/milestones" },
  { label: "Badges", icon: Medal, path: "/badges" },
  { label: "Referrals", icon: Share2, path: "/referrals" },
  { label: "Leaderboard", icon: BarChart3, path: "/leaderboard" },
]

interface SpnOverviewSidebarProps {
  activeLabel?: string
  providerProfile: SpnProviderProfile
  isOpen: boolean
  onClose: () => void
}

export function SpnOverviewSidebar({
  activeLabel = "Overview",
  providerProfile,
  isOpen,
  onClose,
}: SpnOverviewSidebarProps) {
  const navigate = useNavigate()

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-screen w-58.75 shrink-0 flex-col bg-spn-sidebar shadow-[0_5px_18px_rgba(0,0,0,0.1)] transition-transform duration-200 lg:sticky lg:top-0 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-7 py-9">
          <SpnServeaseLogo />
          <SpnIconButton
            icon={X}
            ariaLabel="Close menu"
            onClick={onClose}
            variant="subtle"
            size="sm"
            roundedClassName="rounded-full"
            className="lg:hidden"
            iconClassName="size-4"
          />
        </div>

        <nav className="flex flex-col border-b border-black/60">
          {spnNavItems.map((item) => {
            const isActive = item.label === activeLabel
            const NavIcon = item.icon

            return (
              <button
                key={item.label}
                type="button"
                disabled={!item.path}
                onClick={() => {
                  if (item.path) {
                    navigate(item.path)
                    onClose()
                  }
                }}
                className={cn(
                  "relative flex h-12.25 items-center gap-2.5 px-7 text-left text-lg font-semibold transition-colors hover:bg-spn-green/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:active:scale-100",
                  isActive ? "bg-spn-green/20 text-spn-green" : "text-spn-ink",
                )}
              >
                {isActive && <span className="absolute right-0 top-0 h-full w-1.25 bg-spn-gold" />}
                <NavIcon className="size-6" strokeWidth={1.75} />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="mt-auto p-3">
          <div
            className="relative overflow-hidden rounded-[18px] p-4"
            style={{ background: "linear-gradient(135deg, #28682fcc, #00543a)" }}
          >
            <SpnAccountMenu
              align="start"
              onLoggedOut={onClose}
              triggerClassName="flex w-full items-center gap-2.5 rounded-full bg-white/12 py-1.5 pl-1.5 pr-3 hover:bg-white/20"
              trigger={
                <>
                  <SpnAvatarInitials initials={providerProfile.initials} />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm text-white">{providerProfile.fullName}</span>
                    <span className="text-xs text-white/40">{providerProfile.role}</span>
                  </div>
                  <ChevronsUpDown className="size-4 shrink-0 text-white/50" strokeWidth={1.75} />
                </>
              }
            />

            <div className="mt-4 flex flex-col gap-0">
              <span className="text-xs font-bold text-white">Servease Provider Network (SPN)</span>
              <div className="flex items-center gap-0.5">
                <span className="text-sm font-light text-white">Provider Portal</span>
                <Star className="size-2.5 fill-spn-gold text-spn-gold" />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
