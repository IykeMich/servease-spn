import type { ComponentType } from "react"

export type RouteType = {
  path: string
  name: string
  component: ComponentType
  /**
   * "protected" requires an authenticated session (redirects to /login).
   * "public-only" is only reachable when signed out (redirects away once
   * authenticated, e.g. /login). Omit for routes reachable either way.
   */
  access?: "protected" | "public-only"
}
