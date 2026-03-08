import { useMemo, useState } from 'react'
import ListingCard from '../components/ListingCard'
import { categories, listings } from '../data/mockData'

function BrowseListingsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredListings = useMemo(() => {
    if (selectedCategory === 'All') return listings
    return listings.filter((listing) => listing.category === selectedCategory)
  }, [selectedCategory])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Browse Listings</h1>
        <p className="mt-2 text-slate-600">Search products and connect through private contact requests.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {['All', ...categories].map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-3 py-2 text-xs font-medium sm:px-4 sm:text-sm ${
              selectedCategory === category ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  )
}

export default BrowseListingsPage
