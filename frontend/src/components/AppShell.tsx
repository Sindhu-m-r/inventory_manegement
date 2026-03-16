import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { setAuthToken } from '../services/api'

function LinkItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded px-3 py-2 text-sm ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'}`
      }
    >
      {label}
    </NavLink>
  )
}

export default function AppShell() {
  const { user, token, logout } = useAuth()
  const nav = useNavigate()

  useEffect(() => {
    setAuthToken(token)
  }, [token])

  return (
    <div className="min-h-full">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="text-lg font-semibold">Inventory IMS</div>
            <div className="hidden items-center gap-2 md:flex">
              <LinkItem to="/products" label="Products" />
              <LinkItem to="/analytics" label="Analytics" />
              {user?.role === 'ADMIN' ? (
                <>
                  <LinkItem to="/admin" label="Admin" />
                  <LinkItem to="/admin/requests" label="Requests" />
                  <LinkItem to="/admin/users" label="Users" />
                  <LinkItem to="/admin/logs/users" label="User Logs" />
                  <LinkItem to="/admin/logs/inventory" label="Audit" />
                </>
              ) : (
                <>
                  <LinkItem to="/user" label="Dashboard" />
                  <LinkItem to="/user/request" label="Request" />
                </>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-600">
              {user?.username} ({user?.role})
            </div>
            <button
              className="rounded bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800"
              onClick={() => {
                logout()
                nav('/login')
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

