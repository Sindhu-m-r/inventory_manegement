import { useEffect, useState } from 'react'
import { api } from '../services/api'

type Req = {
  id: number
  userId: number
  username: string
  productId: number
  productName: string
  requestedQuantity: number
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  requestDate: string
}

export default function RequestsManagementPage() {
  const [items, setItems] = useState<Req[]>([])
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setError(null)
    try {
      const res = await api.get<Req[]>('/requests')
      setItems(res.data)
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Failed to load requests')
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function approve(id: number) {
    await api.put(`/requests/${id}/approve`)
    await load()
  }

  async function reject(id: number) {
    await api.put(`/requests/${id}/reject`)
    await load()
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Requests Management</h2>
        <p className="text-sm text-slate-600">Approve or reject product requests.</p>
      </div>

      {error && <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3">{r.id}</td>
                <td className="px-4 py-3">{r.username}</td>
                <td className="px-4 py-3">{r.productName}</td>
                <td className="px-4 py-3">{r.requestedQuantity}</td>
                <td className="px-4 py-3">
                  <span className={r.status === 'PENDING' ? 'font-semibold text-amber-700' : r.status === 'APPROVED' ? 'text-green-700' : 'text-red-700'}>
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  {r.status === 'PENDING' && (
                    <div className="flex justify-end gap-2">
                      <button className="rounded bg-slate-900 px-3 py-1 text-white hover:bg-slate-800" onClick={() => approve(r.id)}>
                        Approve
                      </button>
                      <button className="rounded border px-3 py-1 hover:bg-slate-50" onClick={() => reject(r.id)}>
                        Reject
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-600">
                  No requests
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

