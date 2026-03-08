import { Link } from 'react-router-dom'

function ListingCard({ listing }) {
  return (
    <article className="animate-fadeUp overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <img src={listing.image} alt={listing.title} className="h-44 w-full object-cover" />
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
            {listing.category}
          </span>
          {listing.featured && (
            <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">
              Featured
            </span>
          )}
        </div>
        <h3 className="line-clamp-1 text-lg font-semibold">{listing.title}</h3>
        <p className="line-clamp-2 text-sm text-slate-600">{listing.description}</p>
        <p className="text-xl font-bold text-emerald-700">ETB {listing.price.toLocaleString()}</p>
        <Link
          to={`/product/${listing.id}`}
          className="inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          View Details
        </Link>
      </div>
    </article>
  )
}

export default ListingCard
