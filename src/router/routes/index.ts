import type { RouteType } from "@/type/RouteType"
import HomeView from "@/view/home/home-view"

export const routes: RouteType[] = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
]
