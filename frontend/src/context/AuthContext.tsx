import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

type Role = 'ADMIN' | 'USER'

type AuthUser = {
  username: string
  role: Role
}

type AuthState = {
  token: string | null
  user: AuthUser | null
  login: (token: string, user: AuthUser) => void
  logout: () => void
}

const AuthContext = createContext<AuthState | null>(null)

const LS_TOKEN = 'ims_token'
const LS_USERNAME = 'ims_username'
const LS_ROLE = 'ims_role'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    const t = localStorage.getItem(LS_TOKEN)
    const username = localStorage.getItem(LS_USERNAME)
    const role = localStorage.getItem(LS_ROLE) as Role | null
    if (t && username && role) {
      setToken(t)
      setUser({ username, role })
    }
  }, [])

  const value = useMemo<AuthState>(
    () => ({
      token,
      user,
      login: (t, u) => {
        localStorage.setItem(LS_TOKEN, t)
        localStorage.setItem(LS_USERNAME, u.username)
        localStorage.setItem(LS_ROLE, u.role)
        setToken(t)
        setUser(u)
      },
      logout: () => {
        localStorage.removeItem(LS_TOKEN)
        localStorage.removeItem(LS_USERNAME)
        localStorage.removeItem(LS_ROLE)
        setToken(null)
        setUser(null)
      },
    }),
    [token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export type { Role, AuthUser }

