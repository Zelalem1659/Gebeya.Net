import { Link } from 'react-router-dom'
import { contactRequests, listings } from '../data/mockData'

function SellerDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Seller Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">My Listings</p>
          <p className="text-2xl font-bold">{listings.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">New Requests</p>
          <p className="text-2xl font-bold">{contactRequests.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Plan</p>
          <p className="text-2xl font-bold">Free</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          to="/seller/create-listing"
          className="rounded-md bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white"
        >
          Create Listing
        </Link>
        <Link
          to="/seller/requests"
          className="rounded-md border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700"
        >
          View Contact Requests
        </Link>
        <Link
          to="/seller/profile"
          className="rounded-md border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700"
        >
          Manage Profile
        </Link>
      </div>
    </div>
  )
}

export default SellerDashboardPage
