import { useEffect, useState } from 'react'
import { api } from '../services/api'

type Log = {
  id: number
  userId: number
  username: string
  actionType: string
  description: string
  timestamp: string
}

export default function UserLogsPage() {
  const [items, setItems] = useState<Log[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      setError(null)
      try {
        const res = await api.get<Log[]>('/logs/users')
        setItems(res.data)
      } catch (err: any) {
        setError(err?.response?.data?.error ?? 'Failed to load logs')
      }
    })()
  }, [])

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">User Activity Logs</h2>
        <p className="text-sm text-slate-600">Track user/admin actions.</p>
      </div>

      {error && <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Description</th>
            </tr>
          </thead>
          <tbody>
            {items.map((l) => (
              <tr key={l.id}>
                <td className="px-4 py-3 whitespace-nowrap">{new Date(l.timestamp).toLocaleString()}</td>
                <td className="px-4 py-3">{l.username}</td>
                <td className="px-4 py-3">{l.actionType}</td>
                <td className="px-4 py-3">{l.description}</td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-600">
                  No logs
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

