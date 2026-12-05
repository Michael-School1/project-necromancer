import type { ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../lib/useAuth"

// Sends visitors who are not signed in to the Sign In page, then back here after signing in
function PrivateRoute({ children }: { children: ReactNode }) {
  const { isSignedIn } = useAuth()
  const location = useLocation()
  if (!isSignedIn) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />
  }
  return <>{children}</>
}

export default PrivateRoute
