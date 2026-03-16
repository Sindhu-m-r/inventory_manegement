import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../services/api'

type Product = { id: number; name: string; category: string; brand: string; quantity: number }

export default function RequestProductPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [productId, setProductId] = useState<number | ''>('')
  const [requestedQuantity, setRequestedQuantity] = useState<number>(1)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      const res = await api.get<Product[]>('/products')
      setProducts(res.data)
    })()
  }, [])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setMessage(null)
    setError(null)
    try {
      await api.post('/requests', { productId, requestedQuantity })
      setMessage('Request submitted (PENDING).')
      setProductId('')
      setRequestedQuantity(1)
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Request failed')
    }
  }

  return (
    <div className="mx-auto max-w-xl rounded-xl border bg-white p-6">
      <h2 className="text-xl font-semibold">Request a Product</h2>
      <p className="mt-1 text-sm text-slate-600">Submit a request for approval.</p>

      {message && <div className="mt-4 rounded border border-green-200 bg-green-50 p-3 text-sm text-green-700">{message}</div>}
      {error && <div className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="text-sm font-medium">Product</label>
          <select className="mt-1 w-full rounded border px-3 py-2" value={productId} onChange={(e) => setProductId(e.target.value === '' ? '' : Number(e.target.value))} required>
            <option value="">Select product...</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} • {p.brand} • qty {p.quantity}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Requested quantity</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" min={1} value={requestedQuantity} onChange={(e) => setRequestedQuantity(Number(e.target.value))} required />
        </div>
        <button className="w-full rounded bg-slate-900 px-3 py-2 text-white hover:bg-slate-800">Submit request</button>
      </form>
    </div>
  )
}

