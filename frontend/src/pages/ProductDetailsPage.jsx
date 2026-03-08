import { Link, useParams } from 'react-router-dom'
import { listings } from '../data/mockData'

function ProductDetailsPage() {
  const { id } = useParams()
  const listing = listings.find((item) => item.id === id)

  if (!listing) {
    return <p className="text-lg font-medium text-red-600">Listing not found.</p>
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <img src={listing.image} alt={listing.title} className="h-60 w-full rounded-xl object-cover sm:h-80" />

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <h1 className="text-2xl font-bold sm:text-3xl">{listing.title}</h1>
        <p className="text-sm text-slate-500">Category: {listing.category}</p>
        <p className="text-2xl font-bold text-emerald-700">ETB {listing.price.toLocaleString()}</p>
        <p className="text-slate-700">{listing.description}</p>

        <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Seller phone number is hidden for privacy.
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to={`/contact/${listing.id}`}
            className="rounded-md bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white hover:bg-slate-700"
          >
            Contact Seller
          </Link>
          <Link
            to={`/contact/${listing.id}`}
            className="rounded-md border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Request Call
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailsPage
