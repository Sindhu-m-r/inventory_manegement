import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../services/api'

type Role = 'ADMIN' | 'USER'

type User = {
  id: number
  name: string
  username: string
  email: string
  role: Role
  createdAt: string
}

export default function UserManagementPage() {
  const [items, setItems] = useState<User[]>([])
  const [error, setError] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>('USER')

  async function load() {
    setError(null)
    try {
      const res = await api.get<User[]>('/users')
      setItems(res.data)
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Failed to load users')
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function create(e: FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await api.post('/users', { name, username, email, password, role })
      setName('')
      setUsername('')
      setEmail('')
      setPassword('')
      setRole('USER')
      await load()
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Create user failed')
    }
  }

  async function remove(id: number) {
    await api.delete(`/users/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">User Management</h2>
        <p className="text-sm text-slate-600">Admins can add and delete users.</p>
      </div>

      {error && <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="rounded-xl border bg-white p-4">
        <div className="text-sm font-medium">Add user</div>
        <form className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-5" onSubmit={create}>
          <input className="rounded border px-3 py-2 text-sm" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="rounded border px-3 py-2 text-sm" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input className="rounded border px-3 py-2 text-sm" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="rounded border px-3 py-2 text-sm" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <div className="flex gap-2">
            <select className="w-full rounded border px-3 py-2 text-sm" value={role} onChange={(e) => setRole(e.target.value as Role)}>
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
            <button className="rounded bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800">Add</button>
          </div>
        </form>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3">Username</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3 font-medium">{u.username}</td>
                <td className="px-4 py-3">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">{u.role}</td>
                <td className="px-4 py-3 text-right">
                  <button className="rounded border px-3 py-1 hover:bg-slate-50" onClick={() => remove(u.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-600">
                  No users
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

