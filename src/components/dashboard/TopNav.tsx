import { useContext } from "react"
import { Bell, Calendar, Menu, Search } from "lucide-react"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { figmaAssets } from "./assets"
import { DashboardLayoutContext } from "@/layouts/DashboardLayout"

interface TopNavProps {
  dateLabel?: string
  profileName?: string
  profileRole?: string
  avatarSrc?: string
  onOpenSidebar?: () => void
}

export function TopNav({
  dateLabel = "30th May 2025",
  profileName = "Linda Okoye",
  profileRole = "Provider",
  avatarSrc = figmaAssets.avatar,
  onOpenSidebar,
}: TopNavProps) {
  const layoutContext = useContext(DashboardLayoutContext)
  const openSidebar = onOpenSidebar ?? layoutContext?.openSidebar

  return (
    <div className="mb-6 flex w-full items-center justify-between md:flex-wrap md:gap-3 sm:flex-nowrap">
      {openSidebar ? (
        <button
          type="button"
          aria-label="Open menu"
          onClick={openSidebar}
          className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] border border-[#0b7a5f] bg-white shadow-sm md:hidden"
        >
          <Menu className="size-5 text-[#0b7a5f]" strokeWidth={1.5} />
        </button>
      ) : null}

      <label className="hidden h-[48px] min-w-[200px] flex-1 items-center gap-3 rounded-[9999px] bg-[#f3f7f4] px-4 shadow-[inset_0_0_0_1px_rgba(11,122,95,0.08)] focus-within:ring-2 focus-within:ring-[#0b7a5f]/20 md:flex">
        <Search className="size-4.5 shrink-0 text-[#7b857e]" strokeWidth={1.6} />
        <input
          aria-label="Search"
          placeholder="Search"
          className="min-w-0 flex-1 bg-transparent text-[14px] font-medium text-[#323232] outline-none placeholder:text-[#7b857e]"
        />
      </label>

      <button
        type="button"
        className="hidden h-[48px] shrink-0 items-center rounded-[14px] bg-[#0b7a5f] px-3.5 text-white shadow-sm transition-colors hover:bg-[#0a6f51] md:flex"
      >
        <Calendar className="size-4.5 shrink-0" strokeWidth={1.75} />
        <span className="ml-2 whitespace-nowrap text-xs font-semibold">{dateLabel}</span>
      </button>

      <button
        type="button"
        aria-label="Notifications"
        className="relative grid h-[48px] w-[48px] shrink-0 place-items-center rounded-[14px] border border-[#0b7a5f] bg-white shadow-sm"
      >
        <Bell className="size-5 text-[#f4c34a]" strokeWidth={1.5} />
        <span className="absolute right-2.5 top-2.5 size-2.5 rounded-full bg-[#0b7a5f]" />
      </button>

      <button type="button" className="hidden h-[48px] shrink-0 items-center gap-2.5 rounded-[14px] bg-[#0b7a5f] px-3 text-white shadow-sm md:flex">
        <Avatar className="h-[34px] w-[34px] overflow-hidden">
          <AvatarImage src={avatarSrc} alt={profileName} />
        </Avatar>
        <div className="flex flex-col text-left">
          <span className="whitespace-nowrap text-xs font-semibold leading-tight">{profileName}</span>
          <span className="text-[11px] font-medium leading-tight text-[#e7f1e9]">{profileRole}</span>
        </div>
      </button>
    </div>
  )
}
