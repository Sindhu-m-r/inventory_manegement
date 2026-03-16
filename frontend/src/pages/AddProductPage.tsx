import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'

type Category = 'PHONE' | 'LAPTOP' | 'SPEAKER'

export default function AddProductPage() {
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [category, setCategory] = useState<Category>('PHONE')
  const [brand, setBrand] = useState('')
  const [price, setPrice] = useState<number>(0)
  const [quantity, setQuantity] = useState<number>(0)
  const [ram, setRam] = useState<number | ''>('')
  const [storage, setStorage] = useState<number | ''>('')
  const [processor, setProcessor] = useState('')
  const [screenSize, setScreenSize] = useState<number | ''>('')
  const [batteryCapacity, setBatteryCapacity] = useState<number | ''>('')
  const [cameraMp, setCameraMp] = useState<number | ''>('')
  const [powerOutput, setPowerOutput] = useState<number | ''>('')
  const [bluetoothVersion, setBluetoothVersion] = useState('')
  const [batteryLife, setBatteryLife] = useState<number | ''>('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await api.post('/products', {
        name,
        category,
        brand,
        price,
        quantity,
        ram: ram === '' ? null : ram,
        storage: storage === '' ? null : storage,
        processor: processor || null,
        screenSize: screenSize === '' ? null : screenSize,
        batteryCapacity: batteryCapacity === '' ? null : batteryCapacity,
        cameraMp: cameraMp === '' ? null : cameraMp,
        powerOutput: powerOutput === '' ? null : powerOutput,
        bluetoothVersion: bluetoothVersion || null,
        batteryLife: batteryLife === '' ? null : batteryLife,
      })
      nav('/products')
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Failed to add product')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl rounded-xl border bg-white p-6">
      <h2 className="text-xl font-semibold">Add Product</h2>
      <p className="mt-1 text-sm text-slate-600">Create a new inventory item.</p>

      {error && <div className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <form className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={onSubmit}>
        <div className="md:col-span-2">
          <label className="text-sm font-medium">Name</label>
          <input className="mt-1 w-full rounded border px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className="text-sm font-medium">Category</label>
          <select className="mt-1 w-full rounded border px-3 py-2" value={category} onChange={(e) => setCategory(e.target.value as Category)}>
            <option value="PHONE">PHONE</option>
            <option value="LAPTOP">LAPTOP</option>
            <option value="SPEAKER">SPEAKER</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Brand</label>
          <input className="mt-1 w-full rounded border px-3 py-2" value={brand} onChange={(e) => setBrand(e.target.value)} required />
        </div>
        <div>
          <label className="text-sm font-medium">Price</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
        </div>
        <div>
          <label className="text-sm font-medium">Quantity</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} required />
        </div>

        <div>
          <label className="text-sm font-medium">RAM (GB)</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={ram} onChange={(e) => setRam(e.target.value === '' ? '' : Number(e.target.value))} />
        </div>
        <div>
          <label className="text-sm font-medium">Storage (GB)</label>
          <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={storage} onChange={(e) => setStorage(e.target.value === '' ? '' : Number(e.target.value))} />
        </div>

        {category === 'PHONE' && (
          <>
            <div>
              <label className="text-sm font-medium">Battery (mAh)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={batteryCapacity} onChange={(e) => setBatteryCapacity(e.target.value === '' ? '' : Number(e.target.value))} />
            </div>
            <div>
              <label className="text-sm font-medium">Camera (MP)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={cameraMp} onChange={(e) => setCameraMp(e.target.value === '' ? '' : Number(e.target.value))} />
            </div>
          </>
        )}

        {category === 'LAPTOP' && (
          <>
            <div>
              <label className="text-sm font-medium">Processor</label>
              <input className="mt-1 w-full rounded border px-3 py-2" value={processor} onChange={(e) => setProcessor(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium">Screen size (in)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={screenSize} onChange={(e) => setScreenSize(e.target.value === '' ? '' : Number(e.target.value))} />
            </div>
          </>
        )}

        {category === 'SPEAKER' && (
          <>
            <div>
              <label className="text-sm font-medium">Power output (W)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={powerOutput} onChange={(e) => setPowerOutput(e.target.value === '' ? '' : Number(e.target.value))} />
            </div>
            <div>
              <label className="text-sm font-medium">Bluetooth version</label>
              <input className="mt-1 w-full rounded border px-3 py-2" value={bluetoothVersion} onChange={(e) => setBluetoothVersion(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium">Battery life (hrs)</label>
              <input className="mt-1 w-full rounded border px-3 py-2" type="number" value={batteryLife} onChange={(e) => setBatteryLife(e.target.value === '' ? '' : Number(e.target.value))} />
            </div>
          </>
        )}

        <div className="md:col-span-2 flex gap-2">
          <button className="rounded bg-slate-900 px-3 py-2 text-white hover:bg-slate-800 disabled:opacity-60" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button className="rounded border bg-white px-3 py-2 hover:bg-slate-50" type="button" onClick={() => nav(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

