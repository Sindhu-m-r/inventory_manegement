import { useEffect, useState } from 'react'
import { api } from '../services/api'
import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

type Dashboard = {
  inventoryCountByCategory: Record<string, number>
  inventoryQuantityByCategory: Record<string, number>
  lowStockProducts: number
  pendingRequests: number
  totalProducts: number
  totalUsers: number
}

const COLORS = ['#0f172a', '#334155', '#64748b']

export default function AnalyticsPage() {
  const [data, setData] = useState<Dashboard | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await api.get('/analytics/dashboard')
        setData(res.data)
      } catch (err: any) {
        setError(err?.response?.data?.error ?? 'Failed to load analytics')
      }
    })()
  }, [])

  const pieData = data ? Object.entries(data.inventoryCountByCategory).map(([name, value]) => ({ name, value })) : []

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Analytics</h2>
        <p className="text-sm text-slate-600">Charts for inventory distribution.</p>
      </div>

      {error && <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm font-medium">Inventory count by category</div>
          <div className="mt-3 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={110} label>
                  {pieData.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm font-medium">Quick stats</div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded border bg-slate-50 p-3">
              <div className="text-slate-600">Total products</div>
              <div className="text-lg font-semibold">{data?.totalProducts ?? 0}</div>
            </div>
            <div className="rounded border bg-slate-50 p-3">
              <div className="text-slate-600">Low stock</div>
              <div className="text-lg font-semibold">{data?.lowStockProducts ?? 0}</div>
            </div>
            <div className="rounded border bg-slate-50 p-3">
              <div className="text-slate-600">Pending requests</div>
              <div className="text-lg font-semibold">{data?.pendingRequests ?? 0}</div>
            </div>
            <div className="rounded border bg-slate-50 p-3">
              <div className="text-slate-600">Total users</div>
              <div className="text-lg font-semibold">{data?.totalUsers ?? 0}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

