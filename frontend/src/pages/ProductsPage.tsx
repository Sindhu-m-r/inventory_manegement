import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { money } from '../utils/format'

type Product = {
  id: number
  name: string
  category: 'PHONE' | 'LAPTOP' | 'SPEAKER'
  brand: string
  price: number
  quantity: number
  initialQuantity: number
  lowStock: boolean
}

export default function ProductsPage() {
  const { user } = useAuth()
  const [items, setItems] = useState<Product[]>([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get<Product[]>('/products')
      setItems(data)
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  async function search() {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get<Product[]>('/products/search', { params: { q } })
      setItems(data)
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Search failed')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const lowStockCount = useMemo(() => items.filter((p) => p.lowStock).length, [items])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Products</h2>
          <p className="text-sm text-slate-600">
            {items.length} items{lowStockCount ? ` • ${lowStockCount} low stock` : ''}
          </p>
        </div>

        <div className="flex gap-2">
          <input className="w-64 rounded border px-3 py-2" placeholder="Search name or brand..." value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="rounded border bg-white px-3 py-2 hover:bg-slate-50" onClick={search} disabled={loading}>
            Search
          </button>
          <button className="rounded border bg-white px-3 py-2 hover:bg-slate-50" onClick={load} disabled={loading}>
            Reset
          </button>
          {user?.role === 'ADMIN' && (
            <Link className="rounded bg-slate-900 px-3 py-2 text-white hover:bg-slate-800" to="/admin/products/new">
              Add Product
            </Link>
          )}
        </div>
      </div>

      {error && <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Initial</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id} className={p.lowStock ? 'bg-red-50' : ''}>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3">{p.category}</td>
                <td className="px-4 py-3">{p.brand}</td>
                <td className="px-4 py-3">{money(p.price)}</td>
                <td className="px-4 py-3">{p.quantity}</td>
                <td className="px-4 py-3">{p.initialQuantity}</td>
                <td className="px-4 py-3">
                  {p.lowStock ? <span className="font-semibold text-red-700">Low stock</span> : <span className="text-slate-600">OK</span>}
                </td>
                <td className="px-4 py-3 text-right">
                  {user?.role === 'ADMIN' ? (
                    <Link className="rounded border px-3 py-1 hover:bg-slate-50" to={`/admin/products/${p.id}/edit`}>
                      Edit
                    </Link>
                  ) : null}
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td className="px-4 py-8 text-center text-slate-600" colSpan={8}>
                  {loading ? 'Loading...' : 'No products'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

