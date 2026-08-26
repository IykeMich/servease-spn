import badgeAvatar from "@/assets/figma/images/avatar.png"
import { Avatar } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface SpnAvatarInitialsProps {
  initials: string
  className?: string
}

export function SpnAvatarInitials({ initials, className }: SpnAvatarInitialsProps) {
  return (
    <Avatar className={cn("size-9 shrink-0 overflow-hidden rounded-full", className)}>
      <img src={badgeAvatar} alt={initials} className="size-full object-cover" />
    </Avatar>
  )
}
