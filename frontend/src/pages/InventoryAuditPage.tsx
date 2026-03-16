import { useEffect, useState } from 'react'
import { api } from '../services/api'

type Audit = {
  id: number
  productId: number
  productName: string
  actionType: string
  previousQuantity: number | null
  newQuantity: number | null
  performedBy: string | null
  timestamp: string
}

export default function InventoryAuditPage() {
  const [items, setItems] = useState<Audit[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      setError(null)
      try {
        const res = await api.get<Audit[]>('/logs/inventory')
        setItems(res.data)
      } catch (err: any) {
        setError(err?.response?.data?.error ?? 'Failed to load audit logs')
      }
    })()
  }, [])

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Inventory Audit Logs</h2>
        <p className="text-sm text-slate-600">Track every inventory modification.</p>
      </div>

      {error && <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Prev</th>
              <th className="px-4 py-3">New</th>
              <th className="px-4 py-3">By</th>
            </tr>
          </thead>
          <tbody>
            {items.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3 whitespace-nowrap">{new Date(a.timestamp).toLocaleString()}</td>
                <td className="px-4 py-3">{a.productName}</td>
                <td className="px-4 py-3">{a.actionType}</td>
                <td className="px-4 py-3">{a.previousQuantity ?? '-'}</td>
                <td className="px-4 py-3">{a.newQuantity ?? '-'}</td>
                <td className="px-4 py-3">{a.performedBy ?? '-'}</td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-600">
                  No audit records
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

