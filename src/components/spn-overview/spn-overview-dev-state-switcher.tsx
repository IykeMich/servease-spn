import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import type { SpnOverviewStatus } from "@/components/spn-overview/spn-overview-mocks"

/**
 * TEMP(state-switcher): dev-only control for previewing empty/error/active
 * screens before real API loading/empty/error states are wired up.
 * Remove this file and its usage in spn-overview-topbar.tsx once that lands.
 */

interface SpnDevStateOption {
  label: string
  value: SpnOverviewStatus
}

const spnDevStateOptions: SpnDevStateOption[] = [
  { label: "Active", value: "loaded" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" },
]

interface SpnOverviewDevStateSwitcherProps {
  status: SpnOverviewStatus
  onStatusChange: (status: SpnOverviewStatus) => void
}

export function SpnOverviewDevStateSwitcher({ status, onStatusChange }: SpnOverviewDevStateSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)
  const activeOption = spnDevStateOptions.find((option) => option.value === status) ?? spnDevStateOptions[0]

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((previousOpen) => !previousOpen)}
        className="flex h-[42px] items-center gap-2 rounded-lg border border-dashed border-spn-ink/40 bg-spn-ink/5 px-3.5 text-sm font-semibold text-spn-ink/70 transition-colors hover:bg-spn-ink/10 active:scale-95"
      >
        States: {activeOption.label}
        <ChevronDown className="size-4" strokeWidth={2} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-40 overflow-hidden rounded-xl border border-spn-ink/10 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.15)]">
            {spnDevStateOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onStatusChange(option.value)
                  setIsOpen(false)
                }}
                className={cn(
                  "flex w-full items-center px-4 py-2.5 text-left text-sm font-medium transition-colors hover:bg-spn-ink/5 active:scale-[0.98]",
                  option.value === status ? "text-spn-green" : "text-spn-ink/70",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
