import type { LucideIcon } from "lucide-react"

export interface BadgeItem {
  id: string
  label: string
  icon: LucideIcon
  achieved: boolean
  accentColor: string
  dateLabel?: string
}

export interface BadgeSectionData {
  id: string
  title: string
  items: BadgeItem[]
}
