import type { RouteType } from "@/type/RouteType"
import SpnOverviewView from "@/view/spn-overview/spn-overview-view"
import MilestonesView from "@/view/milestones/milestones-view"
import BadgesView from "@/view/badges/badges-view"
import LeaderboardView from "@/view/leaderboard/leaderboard-view"
import ReferralsView from "@/view/referrals/referrals-view"
import LoginView from "@/view/auth/login-view"

export const routes: RouteType[] = [
  {
    path: "/login",
    name: "login",
    component: LoginView,
    access: "public-only",
  },
  {
    path: "/",
    name: "spn-overview",
    component: SpnOverviewView,
    access: "protected",
  },
  {
    path: "/overview",
    name: "spn-overview",
    component: SpnOverviewView,
    access: "protected",
  },
  {
    path: "/milestones",
    name: "milestones",
    component: MilestonesView,
    access: "protected",
  },
  {
    path: "/badges",
    name: "badges",
    component: BadgesView,
    access: "protected",
  },
  {
    path: "/leaderboard",
    name: "leaderboard",
    component: LeaderboardView,
    access: "protected",
  },
  {
    path: "/referrals",
    name: "referrals",
    component: ReferralsView,
    access: "protected",
  },
]
