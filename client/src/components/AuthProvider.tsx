import { useState } from "react"
import type { ReactNode } from "react"
import { AuthContext } from "../lib/authContext"
import { authenticate, clearSession, getSession } from "../lib/auth-helper"
import { signout } from "../lib/api"
import type { Session, User } from "../lib/types"

// Keeps the signed-in user in React state so the navbar and pages update right away
function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => getSession())

  function login(newSession: Session) {
    authenticate(newSession)
    setSession(newSession)
  }

  async function logout() {
    clearSession()
    setSession(null)
    try {
      await signout()
    } catch {
      // already signed out locally
    }
  }

  function updateUser(user: User) {
    if (!session) return
    const updated = { ...session, user: { ...session.user, name: user.name, email: user.email } }
    authenticate(updated)
    setSession(updated)
  }

  return (
    <AuthContext.Provider value={{ session, isSignedIn: session !== null, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
