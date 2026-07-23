import type { RouteType } from "@/type/RouteType"
import SpnOverviewView from "@/view/spn-overview/spn-overview-view"
import MilestonesView from "@/view/milestones/milestones-view"

export const routes: RouteType[] = [
  {
    path: "/",
    name: "spn-overview",
    component: SpnOverviewView,
  },
  {
    path: "/overview",
    name: "spn-overview",
    component: SpnOverviewView,
  },
  {
    path: "/milestones",
    name: "milestones",
    component: MilestonesView,
  },
]
