import { contactRequests, listings, users } from '../data/mockData'

function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Admin Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Users</p>
          <p className="text-2xl font-bold">{users.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Listings</p>
          <p className="text-2xl font-bold">{listings.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Contact Requests</p>
          <p className="text-2xl font-bold">{contactRequests.length}</p>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardPage
