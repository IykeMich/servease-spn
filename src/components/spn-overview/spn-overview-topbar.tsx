import { useState } from "react"
import { Bell, Calendar, Menu, Search } from "lucide-react"
import type { SpnNotification, SpnOverviewStatus, SpnProviderProfile } from "@/components/spn-overview/spn-overview-mocks"
import { SpnOverviewNotificationsPanel } from "@/components/spn-overview/spn-overview-notifications-panel"
import { SpnOverviewDevStateSwitcher } from "@/components/spn-overview/spn-overview-dev-state-switcher"

interface SpnOverviewTopbarProps {
  providerProfile: SpnProviderProfile
  dateRangeLabel: string
  notifications: SpnNotification[]
  status: SpnOverviewStatus
  onStatusChange: (status: SpnOverviewStatus) => void
  onOpenSidebar: () => void
}

export function SpnOverviewTopbar({
  providerProfile,
  dateRangeLabel,
  notifications,
  status,
  onStatusChange,
  onOpenSidebar,
}: SpnOverviewTopbarProps) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [notificationItems, setNotificationItems] = useState(notifications)

  return (
    <div className="flex items-center justify-between gap-4 lg:gap-9">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open menu"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-spn-green/50 bg-spn-green/10 transition-colors hover:bg-spn-green/20 active:scale-95 lg:hidden"
        >
          <Menu className="size-5 text-spn-green" strokeWidth={1.75} />
        </button>

        <div className="hidden h-11.75 flex-1 items-center gap-1.5 rounded-full bg-black/10 px-5 sm:px-7 lg:flex">
          <Search className="size-4 shrink-0 text-spn-ink/60" strokeWidth={1.5} />
          <span className="text-base font-medium text-spn-ink/60">Search</span>
        </div>
      </div>

      <div className="relative flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          className="hidden h-10.5 items-center gap-2 rounded-lg bg-spn-green px-3.5 text-sm font-semibold text-white opacity-60 transition-opacity hover:opacity-100 active:scale-95 lg:flex"
        >
          <Calendar className="size-5" strokeWidth={1.75} />
          <span>{dateRangeLabel}</span>
        </button>

        <button
          type="button"
          aria-label="Notifications"
          onClick={() => setIsNotificationsOpen((previousOpen) => !previousOpen)}
          className="flex size-14 items-center justify-center rounded-lg border border-spn-green/50 bg-spn-green/10 transition-colors hover:bg-spn-green/20 active:scale-95"
        >
          <Bell className="size-6 text-spn-gold" strokeWidth={1.75} />
        </button>

        <div className="hidden h-14 items-center gap-3 rounded-lg border border-spn-green/50 bg-spn-green/10 pl-2.5 pr-6 lg:flex lg:min-w-50">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-spn-gold text-xs font-bold text-spn-green-dark">
            {providerProfile.initials}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-spn-ink">{providerProfile.fullName}</span>
            <span className="text-xs font-semibold text-spn-ink/60">{providerProfile.role}</span>
          </div>
        </div>

        {/* TEMP(state-switcher): remove once real loading/empty/error states are wired up */}
        <SpnOverviewDevStateSwitcher status={status} onStatusChange={onStatusChange} />

        {isNotificationsOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
            <SpnOverviewNotificationsPanel
              notifications={notificationItems}
              onClose={() => setIsNotificationsOpen(false)}
              onMarkAllRead={() =>
                setNotificationItems((previousNotifications) =>
                  previousNotifications.map((notification) => ({ ...notification, isUnread: false })),
                )
              }
            />
          </>
        )}
      </div>
    </div>
  )
}
