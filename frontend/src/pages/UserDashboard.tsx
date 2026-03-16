import { Link } from 'react-router-dom'

export default function UserDashboard() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border bg-white p-6">
        <h2 className="text-xl font-semibold">User Dashboard</h2>
        <p className="mt-1 text-sm text-slate-600">Search products, request devices, and view analytics.</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link className="rounded bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800" to="/products">
            Browse products
          </Link>
          <Link className="rounded border bg-white px-3 py-2 text-sm hover:bg-slate-50" to="/user/request">
            Request product
          </Link>
          <Link className="rounded border bg-white px-3 py-2 text-sm hover:bg-slate-50" to="/analytics">
            Analytics
          </Link>
        </div>
      </div>
    </div>
  )
}

