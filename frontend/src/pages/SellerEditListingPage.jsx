import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { listings } from '../data/mockData'

function SellerEditListingPage() {
  const { id } = useParams()
  const listing = useMemo(() => listings.find((item) => item.id === id), [id])

  if (!listing) {
    return <p className="text-lg font-medium text-red-600">Listing not found.</p>
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h1 className="text-xl font-bold sm:text-2xl">Edit Listing</h1>
      <form className="grid gap-3">
        <input defaultValue={listing.title} className="rounded-md border border-slate-300 px-3 py-2" />
        <textarea defaultValue={listing.description} rows={4} className="rounded-md border border-slate-300 px-3 py-2" />
        <input defaultValue={listing.price} type="number" className="rounded-md border border-slate-300 px-3 py-2" />
        <input defaultValue={listing.category} className="rounded-md border border-slate-300 px-3 py-2" />
        <button className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white sm:w-auto">
          Save Changes
        </button>
      </form>
    </div>
  )
}

export default SellerEditListingPage
