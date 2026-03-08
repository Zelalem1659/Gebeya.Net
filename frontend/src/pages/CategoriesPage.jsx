import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'

function CategoriesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Categories</h1>
      <p className="text-slate-600">Explore marketplace categories and discover relevant listings.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category}
            to="/browse"
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300"
          >
            <h2 className="text-lg font-semibold">{category}</h2>
            <p className="mt-1 text-sm text-slate-600">Browse {category.toLowerCase()} listings</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default CategoriesPage
