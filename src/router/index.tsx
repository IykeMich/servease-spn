import { BrowserRouter, Routes, Route } from "react-router-dom"
import { routes } from "@/router/routes"
import { ProtectedRoute, PublicOnlyRoute } from "@/router/protected-route"

function renderRouteElement(route: (typeof routes)[number]) {
  const element = <route.component />

  if (route.access === "protected") {
    return <ProtectedRoute>{element}</ProtectedRoute>
  }

  if (route.access === "public-only") {
    return <PublicOnlyRoute>{element}</PublicOnlyRoute>
  }

  return element
}

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map((route) => (
          <Route key={route.path} path={route.path} element={renderRouteElement(route)} />
        ))}
      </Routes>
    </BrowserRouter>
  )
}
