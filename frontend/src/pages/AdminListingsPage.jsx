import { listings } from '../data/mockData'

function AdminListingsPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold sm:text-3xl">All Listings</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {listings.map((listing) => (
          <article key={listing.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold">{listing.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{listing.category}</p>
            <p className="mt-1 text-sm text-slate-600">Seller: {listing.sellerName}</p>
            <p className="mt-2 text-lg font-bold text-emerald-700">ETB {listing.price.toLocaleString()}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default AdminListingsPage
