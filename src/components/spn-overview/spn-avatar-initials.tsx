import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface SpnAvatarInitialsProps {
  initials: string
  className?: string
}

export function SpnAvatarInitials({ initials, className }: SpnAvatarInitialsProps) {
  return (
    <Avatar className={cn("size-9 shrink-0", className)}>
      <AvatarFallback className="bg-spn-gold text-xs font-bold text-spn-green-dark">{initials}</AvatarFallback>
    </Avatar>
  )
}
