import { Link } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import { listings, revenueModels } from '../data/mockData'

function HomePage() {
  return (
    <div className="space-y-8">
      <section className="animate-fadeUp rounded-2xl bg-gradient-to-r from-brand-800 to-emerald-600 p-5 text-white sm:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">GebeyaNet Marketplace</h1>
        <p className="mt-3 max-w-2xl text-white/90">
          Buy and sell in a privacy-protected marketplace. Sellers post products, buyers browse listings,
          and contact happens through the platform without exposing private phone numbers publicly.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to="/browse"
            className="rounded-md bg-white px-4 py-2 text-center font-medium text-emerald-700 transition duration-200 hover:scale-105"
          >
            Browse Listings
          </Link>
          <Link
            to="/seller/post-item"
            className="animate-softPulse rounded-md bg-slate-900 px-4 py-2 text-center font-medium text-white"
          >
            Post an Item
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Listings</h2>
          <Link to="/browse" className="text-sm font-medium text-emerald-700 hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold">Business Model</h2>
        <ul className="mt-3 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
          {revenueModels.map((item) => (
            <li key={item} className="rounded-md bg-slate-100 px-3 py-2">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default HomePage
