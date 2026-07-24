import { DashboardLayout } from "@/layouts/DashboardLayout"
import { SpnOverview } from "@/components/spn-overview/spn-overview"

function SpnOverviewView() {
  return (
    <DashboardLayout>
      <SpnOverview status="loaded" />
    </DashboardLayout>
  )
}

export default SpnOverviewView
