import { useContext } from "react"
import { Menu, Bell } from "lucide-react"
import { DashboardLayoutContext } from "@/layouts/DashboardLayout"

interface MobilePageHeaderProps {
  title: string
  showBell?: boolean
}

/**
 * Mobile-only page header with a hamburger menu button that correctly reads
 * DashboardLayoutContext from within the provider tree.
 * Must be rendered as a child of <DashboardLayout>.
 */
export function MobilePageHeader({ title, showBell = false }: MobilePageHeaderProps) {
  const layoutContext = useContext(DashboardLayoutContext)

  return (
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
        <h1 className="font-['Lato',Arial,sans-serif] text-[28px] font-bold text-spn-ink">{title}</h1>
      </div>

      {showBell && (
        <button
          type="button"
          aria-label="Notifications"
          className="relative grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-[#0b7a5f] bg-white shadow-sm"
        >
          <Bell className="size-5 text-[#f4c34a]" strokeWidth={1.5} />
          <span className="absolute right-2.5 top-2.5 size-2.5 rounded-full bg-[#0b7a5f]" />
        </button>
      )}
    </div>
  )
}
