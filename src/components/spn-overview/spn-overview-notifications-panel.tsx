import type { LucideIcon } from "lucide-react"
import { Briefcase, Medal, Share2, TrendingUp, Trophy, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { SpnIconButton } from "@/components/spn-overview/spn-icon-button"
import { SpnButton } from "@/components/spn-overview/spn-button"
import type { SpnNotification, SpnNotificationIcon } from "@/components/spn-overview/spn-overview-mocks"

const spnNotificationIconMap: Record<SpnNotificationIcon, LucideIcon> = {
  trophy: Trophy,
  referral: Share2,
  "trending-up": TrendingUp,
  payout: Briefcase,
  badge: Medal,
}

interface SpnOverviewNotificationsPanelProps {
  notifications: SpnNotification[]
  onClose: () => void
  onMarkAllRead: () => void
}

export function SpnOverviewNotificationsPanel({
  notifications,
  onClose,
  onMarkAllRead,
}: SpnOverviewNotificationsPanelProps) {
  const unreadCount = notifications.filter((notification) => notification.isUnread).length

  return (
    <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(26.25rem,calc(100vw-2rem))] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
      <div className="flex items-start justify-between px-8 pt-7 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-spn-ink">Notifications</h2>
          <p className="mt-1 text-sm text-spn-ink/50">{unreadCount} unread</p>
        </div>
        <SpnIconButton
          icon={X}
          ariaLabel="Close notifications"
          onClick={onClose}
          variant="subtle"
          size="sm"
          roundedClassName="rounded-full"
          className="border border-spn-ink/40"
          iconClassName="size-4"
        />
      </div>

      <div className="max-h-[80vh] overflow-y-auto">
        {notifications.map((notification) => {
          const NotificationIcon = spnNotificationIconMap[notification.icon]

          return (
            <div
              key={notification.id}
              className={cn(
                "flex gap-3 border-t border-black/5 px-8 py-5",
                notification.isUnread && "bg-spn-green/10",
              )}
            >
              <div
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full",
                  notification.isUnread ? "bg-spn-green/20 text-spn-green" : "bg-spn-ink/10 text-spn-ink/50",
                )}
              >
                <NotificationIcon className="size-4" strokeWidth={1.75} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <span className={cn("text-sm font-bold", notification.isUnread ? "text-spn-green" : "text-spn-ink")}>
                    {notification.title}
                  </span>
                  <span className="shrink-0 text-xs text-spn-ink/40">{notification.timestamp}</span>
                </div>
                <p className={cn("mt-1 text-sm", notification.isUnread ? "text-spn-green/90" : "text-spn-ink/60")}>
                  {notification.body}
                </p>
              </div>

              {notification.isUnread && <span className="mt-1.5 size-2 shrink-0 self-start rounded-full bg-spn-green" />}
            </div>
          )
        })}
      </div>

      <div className="p-6 pt-4">
        <SpnButton variant="outline" onClick={onMarkAllRead} className="rounded-full py-3">
          Mark all as read
        </SpnButton>
      </div>
    </div>
  )
}
