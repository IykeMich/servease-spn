import type { ReactNode } from "react"
import { useNavigate } from "react-router"
import { LogOut } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { useAuth } from "@/providers/auth-provider"

interface SpnAccountMenuProps {
  trigger: ReactNode
  align?: "start" | "end"
  triggerClassName?: string
  onLoggedOut?: () => void
}

export function SpnAccountMenu({ trigger, align = "end", triggerClassName, onLoggedOut }: SpnAccountMenuProps) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    onLoggedOut?.()
    navigate("/login")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" className={cn("cursor-pointer text-left transition-opacity hover:opacity-90 active:scale-[0.99]", triggerClassName)}>
          {trigger}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} sideOffset={8} className="min-w-44 rounded-xl border-spn-ink/10 p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.15)]">
        <DropdownMenuItem
          variant="destructive"
          onSelect={handleLogout}
          className="cursor-pointer gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold"
        >
          <LogOut className="size-4" strokeWidth={1.75} />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
