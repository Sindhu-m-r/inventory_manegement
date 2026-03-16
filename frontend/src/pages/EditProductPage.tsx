import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../services/api'

type Category = 'PHONE' | 'LAPTOP' | 'SPEAKER'

type Product = {
  id: number
  name: string
  category: Category
  brand: string
  price: number
  quantity: number
  storage?: number | null
  ram?: number | null
  batteryCapacity?: number | null
  cameraMp?: number | null
  processor?: string | null
  screenSize?: number | null
  powerOutput?: number | null
  bluetoothVersion?: string | null
  batteryLife?: number | null
}

export default function EditProductPage() {
  const { id } = useParams()
  const nav = useNavigate()

  const [p, setP] = useState<Product | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    ;(async () => {
      setError(null)
      try {
        const res = await api.get<Product>(`/products/${id}`)
        setP(res.data)
      } catch (err: any) {
        setError(err?.response?.data?.error ?? 'Failed to load product')
      }
    })()
  }, [id])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!p) return
    setLoading(true)
    setError(null)
    try {
      await api.put(`/products/${p.id}`, {
        name: p.name,
        category: p.category,
        brand: p.brand,
        price: p.price,
        quantity: p.quantity,
        storage: p.storage ?? null,
        ram: p.ram ?? null,
        batteryCapacity: p.batteryCapacity ?? null,
        cameraMp: p.cameraMp ?? null,
        processor: p.processor ?? null,
        screenSize: p.screenSize ?? null,
        powerOutput: p.powerOutput ?? null,
        bluetoothVersion: p.bluetoothVersion ?? null,
        batteryLife: p.batteryLife ?? null,
      })
      nav('/products')
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  if (!p) {
    return <div className="rounded border bg-white p-6">{error ? <div className="text-red-700">{error}</div> : 'Loading...'}</div>
  }

  return (
    <div className="mx-auto max-w-2xl rounded-xl border bg-white p-6">
      <h2 className="text-xl font-semibold">Edit Product</h2>
      <p className="mt-1 text-sm text-slate-600">Update inventory values.</p>

      {error && <div className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <form className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={onSubmit}>
        <div className="md:col-span-2">
          <label className="text-sm font-medium">Name</label>
          <input className="mt-1 w-full rounded border px-3 py-2" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} required />
        </div>
        <div>
          <label className="text-sm font-medium">Category</label>
          <select className="mt-1 w-full rounded border px-3 py-2" value={p.category} onChange={(e) => setP({ ...p, category: e.target.value as Category })}>
            <option value="PHONE">PHONE</option>
            <option value="LAPTOP">LAPTOP</option>
            <option value="SPEAKER">SPEAKER</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Brand</label>
          <input className="mt-1 w-full rounded border px-3 py-2" value={p.brand} onChange={(e) => setP({ ...p, brand: e.target.value })} required />
        </div>
        <div>
          <label className="text-sm font-medium">Price</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.price} onChange={(e) => setP({ ...p, price: Number(e.target.value) })} required />
        </div>
        <div>
          <label className="text-sm font-medium">Quantity</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.quantity} onChange={(e) => setP({ ...p, quantity: Number(e.target.value) })} required />
        </div>

        <div>
          <label className="text-sm font-medium">RAM (GB)</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.ram ?? ''} onChange={(e) => setP({ ...p, ram: e.target.value === '' ? null : Number(e.target.value) })} />
        </div>
        <div>
          <label className="text-sm font-medium">Storage (GB)</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.storage ?? ''} onChange={(e) => setP({ ...p, storage: e.target.value === '' ? null : Number(e.target.value) })} />
        </div>

        {p.category === 'PHONE' && (
          <>
            <div>
              <label className="text-sm font-medium">Battery (mAh)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.batteryCapacity ?? ''} onChange={(e) => setP({ ...p, batteryCapacity: e.target.value === '' ? null : Number(e.target.value) })} />
            </div>
            <div>
              <label className="text-sm font-medium">Camera (MP)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.cameraMp ?? ''} onChange={(e) => setP({ ...p, cameraMp: e.target.value === '' ? null : Number(e.target.value) })} />
            </div>
          </>
        )}

        {p.category === 'LAPTOP' && (
          <>
            <div>
              <label className="text-sm font-medium">Processor</label>
              <input className="mt-1 w-full rounded border px-3 py-2" value={p.processor ?? ''} onChange={(e) => setP({ ...p, processor: e.target.value })} />
            </div>
            <div>
              <label className="text-sm font-medium">Screen size (in)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.screenSize ?? ''} onChange={(e) => setP({ ...p, screenSize: e.target.value === '' ? null : Number(e.target.value) })} />
            </div>
          </>
        )}

        {p.category === 'SPEAKER' && (
          <>
            <div>
              <label className="text-sm font-medium">Power output (W)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.powerOutput ?? ''} onChange={(e) => setP({ ...p, powerOutput: e.target.value === '' ? null : Number(e.target.value) })} />
            </div>
            <div>
              <label className="text-sm font-medium">Bluetooth version</label>
              <input className="mt-1 w-full rounded border px-3 py-2" value={p.bluetoothVersion ?? ''} onChange={(e) => setP({ ...p, bluetoothVersion: e.target.value })} />
            </div>
            <div>
              <label className="text-sm font-medium">Battery life (hrs)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={p.batteryLife ?? ''} onChange={(e) => setP({ ...p, batteryLife: e.target.value === '' ? null : Number(e.target.value) })} />
            </div>
          </>
        )}

        <div className="md:col-span-2 flex gap-2">
          <button className="rounded bg-slate-900 px-3 py-2 text-white hover:bg-slate-800 disabled:opacity-60" disabled={loading}>
            {loading ? 'Saving...' : 'Save changes'}
          </button>
          <button className="rounded border bg-white px-3 py-2 hover:bg-slate-50" type="button" onClick={() => nav(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

