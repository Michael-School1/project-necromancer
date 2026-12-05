import { createContext } from "react"
import type { Session, User } from "./types"

export interface AuthState {
  session: Session | null
  isSignedIn: boolean
  login: (session: Session) => void
  logout: () => Promise<void>
  updateUser: (user: User) => void
}

export const AuthContext = createContext<AuthState | null>(null)
