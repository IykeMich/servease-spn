import type { LucideIcon } from "lucide-react"
import { Award, Medal, Share2, TrendingUp, Wallet, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { SpnButton } from "@/components/spn-overview/spn-button"
import { SpnFullErrorState } from "@/components/spn-overview/spn-full-error-state"
import type { SpnNotification, SpnNotificationIcon, SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"

const spnNotificationIconMap: Record<SpnNotificationIcon, LucideIcon> = {
  trophy: Award,
  referral: Share2,
  "trending-up": TrendingUp,
  payout: Wallet,
  badge: Medal,
}

interface SpnOverviewNotificationsPanelProps {
  status: SpnOverviewStatus
  notifications: SpnNotification[]
  onClose: () => void
  onMarkAllRead: () => void
  onRetry: () => void
}

export function SpnOverviewNotificationsPanel({
  status,
  notifications,
  onClose,
  onMarkAllRead,
  onRetry,
}: SpnOverviewNotificationsPanelProps) {
  const isError = status === "error"
  const unreadCount = notifications.filter((notification) => notification.isUnread).length

  return (
    <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(32.1875rem,calc(100vw-2rem))] overflow-hidden rounded-[22px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
      <div className="flex items-start justify-between px-8 pt-7 pb-5">
        <div>
          <h2 className="text-xl font-semibold text-spn-ink">Notifications</h2>
          {!isError && <p className="mt-1 text-sm font-semibold text-spn-ink/60">{unreadCount} unread</p>}
        </div>
        <button type="button" onClick={onClose} aria-label="Close notifications" className="text-spn-ink transition-opacity hover:opacity-70">
          <X className="size-7" strokeWidth={1.75} />
        </button>
      </div>

      {isError ? (
        <div className="px-8 pb-9">
          <SpnFullErrorState
            title="Couldn't load notifications"
            descriptionLines={["Check your connection and try again."]}
            onRetry={onRetry}
          />
        </div>
      ) : (
        <>
          <div className="spn-scrollbar max-h-[28rem] overflow-y-auto border-t border-spn-green/30">
            {notifications.map((notification) => {
              const NotificationIcon = spnNotificationIconMap[notification.icon]

              return (
                <div
                  key={notification.id}
                  className={cn(
                    "relative flex gap-3 border-b border-spn-green/30 px-8 py-5 last:border-b-0",
                    notification.isUnread && "bg-spn-green/10",
                  )}
                >
                  <div
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full",
                      notification.isUnread ? "bg-spn-green/30 text-spn-green" : "bg-black/10 text-spn-ink",
                    )}
                  >
                    <NotificationIcon className="size-4" strokeWidth={1.75} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn("text-sm font-extrabold", notification.isUnread ? "text-spn-green" : "text-spn-ink")}
                      >
                        {notification.title}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 text-xs font-semibold",
                          notification.isUnread ? "text-black/40" : "text-spn-ink",
                        )}
                      >
                        {notification.timestamp}
                      </span>
                    </div>
                    <p className={cn("mt-1 text-sm", notification.isUnread ? "text-spn-green" : "text-spn-ink/80")}>
                      {notification.body}
                    </p>
                  </div>

                  {notification.isUnread && (
                    <span className="absolute right-8 top-14.5 size-1.5 rounded-full bg-spn-green" />
                  )}
                </div>
              )
            })}
          </div>

          <div className="p-6 pt-4">
            <SpnButton variant="outline" onClick={onMarkAllRead} className="rounded-[10px] border-spn-green/50 py-2.5">
              Mark all as read
            </SpnButton>
          </div>
        </>
      )}
    </div>
  )
}
