import { listings } from '../data/mockData'

function AdminModerationPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold sm:text-3xl">Listing Moderation</h1>
      <p className="text-sm text-slate-600">Approve or monitor listings before wider visibility.</p>
      <div className="space-y-3">
        {listings.map((listing) => (
          <article key={listing.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold">{listing.title}</h2>
            <p className="text-sm text-slate-600">Seller: {listing.sellerName}</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <button className="rounded-md bg-emerald-600 px-3 py-1 text-sm font-medium text-white">Approve</button>
              <button className="rounded-md bg-rose-600 px-3 py-1 text-sm font-medium text-white">Flag</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default AdminModerationPage
