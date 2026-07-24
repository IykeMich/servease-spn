import type { RouteType } from "@/type/RouteType"
import SpnOverviewView from "@/view/spn-overview/spn-overview-view"
import BadgesView from "@/view/badges/badges-view"
import MilestonesView from "@/view/milestones/milestones-view"
import ReferralsView from "@/view/referrals/referrals-view"
import LeaderboardView from "@/view/leaderboard/leaderboard-view"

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
    path: "/badges",
    name: "badges",
    component: BadgesView,
  },
  {
    path: "/milestones",
    name: "milestones",
    component: MilestonesView,
  },
  {
    path: "/referrals",
    name: "referrals",
    component: ReferralsView,
  },
  {
    path: "/leaderboard",
    name: "leaderboard",
    component: LeaderboardView,
  },
]
