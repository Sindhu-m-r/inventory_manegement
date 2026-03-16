import { useEffect, useState } from 'react'
import { api } from '../services/api'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  LineChart,
} from 'recharts'

type Dashboard = {
  totalProducts: number
  totalUsers: number
  pendingRequests: number
  lowStockProducts: number
  inventoryCountByCategory: Record<string, number>
  inventoryQuantityByCategory: Record<string, number>
  lowStockItems: { productId: number; name: string; category: string; quantity: number; initialQuantity: number; remainingPercent: number }[]
  requestTrendsLast7Days: { date: string; requests: number }[]
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="text-sm text-slate-600">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
    </div>
  )
}

export default function AdminDashboard() {
  const [data, setData] = useState<Dashboard | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      setError(null)
      try {
        const res = await api.get<Dashboard>('/analytics/dashboard')
        setData(res.data)
      } catch (err: any) {
        setError(err?.response?.data?.error ?? 'Failed to load dashboard')
      }
    })()
  }, [])

  const byCategory = data
    ? Object.entries(data.inventoryQuantityByCategory).map(([k, v]) => ({ category: k, quantity: v }))
    : []
  const trends = data ? data.requestTrendsLast7Days : []

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-xl font-semibold">Admin Dashboard</h2>
          <p className="text-sm text-slate-600">Overview + low stock alerts.</p>
        </div>
        <div className="flex gap-2">
          <Link className="rounded bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800" to="/admin/requests">
            Manage Requests
          </Link>
          <Link className="rounded border bg-white px-3 py-2 text-sm hover:bg-slate-50" to="/products">
            View Products
          </Link>
        </div>
      </div>

      {error && <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <Stat label="Total products" value={data?.totalProducts ?? 0} />
        <Stat label="Low stock products" value={data?.lowStockProducts ?? 0} />
        <Stat label="Pending requests" value={data?.pendingRequests ?? 0} />
        <Stat label="Total users" value={data?.totalUsers ?? 0} />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm font-medium">Stock quantity by category</div>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="quantity" fill="#0f172a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm font-medium">Request trends (last 7 days)</div>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="requests" stroke="#0f172a" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-red-700">Low stock alerts</div>
          <Link className="text-sm underline" to="/products">
            View all products
          </Link>
        </div>
        <div className="mt-3 overflow-hidden rounded border">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-3 py-2">Product</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Qty</th>
                <th className="px-3 py-2">Initial</th>
                <th className="px-3 py-2">Remaining</th>
              </tr>
            </thead>
            <tbody>
              {(data?.lowStockItems ?? []).map((it) => (
                <tr key={it.productId} className="bg-red-50">
                  <td className="px-3 py-2 font-medium">{it.name}</td>
                  <td className="px-3 py-2">{it.category}</td>
                  <td className="px-3 py-2">{it.quantity}</td>
                  <td className="px-3 py-2">{it.initialQuantity}</td>
                  <td className="px-3 py-2">{it.remainingPercent.toFixed(2)}%</td>
                </tr>
              ))}
              {!data?.lowStockItems?.length && (
                <tr>
                  <td colSpan={5} className="px-3 py-6 text-center text-slate-600">
                    No low stock products
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

