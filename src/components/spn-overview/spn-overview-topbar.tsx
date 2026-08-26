import { useState } from "react"
import { Bell, Calendar, ChevronsUpDown, Menu, Search } from "lucide-react"
import type { SpnNotification, SpnOverviewStatus, SpnProviderProfile } from "@/components/spn-overview/spn-overview-mocks"
import { SpnOverviewNotificationsPanel } from "@/components/spn-overview/spn-overview-notifications-panel"
import { SpnIconButton } from "@/components/spn-overview/spn-icon-button"
import { SpnAvatarInitials } from "@/components/spn-overview/spn-avatar-initials"
import { SpnAccountMenu } from "@/components/spn-overview/spn-account-menu"

interface SpnOverviewTopbarProps {
  providerProfile: SpnProviderProfile
  dateRangeLabel: string
  notifications: SpnNotification[]
  status: SpnOverviewStatus
  onRetry: () => void
  onOpenSidebar: () => void
}

export function SpnOverviewTopbar({
  providerProfile,
  dateRangeLabel,
  notifications,
  status,
  onRetry,
  onOpenSidebar,
}: SpnOverviewTopbarProps) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [notificationItems, setNotificationItems] = useState(notifications)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="flex items-center justify-between gap-4 lg:gap-9">
      <div className="flex flex-1 items-center gap-3">
        <SpnIconButton
          icon={Menu}
          ariaLabel="Open menu"
          onClick={onOpenSidebar}
          roundedClassName="rounded-full"
          className="shrink-0 lg:hidden"
          iconClassName="text-spn-green"
        />

        <div className="relative hidden flex-1 lg:block">
          <Search className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-spn-ink/60 sm:left-7" strokeWidth={1.5} />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search"
            className="h-11.75 w-full rounded-full bg-black/10 pr-5 pl-11 text-base font-medium text-spn-ink placeholder:text-spn-ink/60 outline-none focus-visible:ring-2 focus-visible:ring-spn-green/40 sm:pr-7 sm:pl-13"
          />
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

        <SpnIconButton
          icon={Bell}
          ariaLabel="Notifications"
          size="lg"
          onClick={() => setIsNotificationsOpen((previousOpen) => !previousOpen)}
          iconClassName="size-6 text-spn-gold"
        />

        <SpnAccountMenu
          triggerClassName="hidden h-14 items-center gap-3 rounded-lg border border-spn-green/50 bg-spn-green/10 pl-2.5 pr-4 lg:flex lg:min-w-50"
          trigger={
            <>
              <SpnAvatarInitials initials={providerProfile.initials} />
              <div className="flex flex-1 flex-col">
                <span className="text-sm font-semibold text-spn-ink">{providerProfile.fullName}</span>
                <span className="text-xs font-semibold text-spn-ink/60">{providerProfile.role}</span>
              </div>
              <ChevronsUpDown className="size-4 shrink-0 text-spn-ink/40" strokeWidth={1.75} />
            </>
          }
        />

        {isNotificationsOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
            <SpnOverviewNotificationsPanel
              status={status}
              notifications={notificationItems}
              onClose={() => setIsNotificationsOpen(false)}
              onMarkAllRead={() =>
                setNotificationItems((previousNotifications) =>
                  previousNotifications.map((notification) => ({ ...notification, isUnread: false })),
                )
              }
              onRetry={onRetry}
            />
          </>
        )}
      </div>
    </div>
  )
}
