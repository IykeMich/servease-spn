import { createContext, useState, type ReactNode } from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"

interface DashboardLayoutContextValue {
  openSidebar: () => void
}

export const DashboardLayoutContext = createContext<DashboardLayoutContextValue | undefined>(undefined)

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <DashboardLayoutContext.Provider value={{ openSidebar: () => setIsSidebarOpen(true) }}>
      <div className="min-h-screen bg-white">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-5 md:px-6">
          <div className="flex min-h-[calc(100vh-40px)] md:gap-6">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </div>
      </div>
    </DashboardLayoutContext.Provider>
  )
}
