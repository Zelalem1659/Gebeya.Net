import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItemClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition duration-200 hover:-translate-y-0.5 ${
    isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-200'
  }`

function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-xl font-bold tracking-tight text-emerald-700 sm:text-2xl">
              GebeyaNet
            </Link>
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 md:hidden"
            >
              Menu
            </button>
          </div>

          <nav className={`${isMenuOpen ? 'mt-3 flex' : 'hidden'} flex-col gap-2 md:mt-3 md:flex md:flex-row md:flex-wrap md:items-center`}>
            <NavLink to="/" className={navItemClass} onClick={() => setIsMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/browse" className={navItemClass} onClick={() => setIsMenuOpen(false)}>
              Browse
            </NavLink>
            <NavLink to="/categories" className={navItemClass} onClick={() => setIsMenuOpen(false)}>
              Categories
            </NavLink>
            <NavLink to="/seller/dashboard" className={navItemClass} onClick={() => setIsMenuOpen(false)}>
              Seller
            </NavLink>
            <NavLink to="/admin/dashboard" className={navItemClass} onClick={() => setIsMenuOpen(false)}>
              Admin
            </NavLink>
            <NavLink to="/login" className={navItemClass} onClick={() => setIsMenuOpen(false)}>
              Login
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl animate-fadeUp px-4 py-6 sm:py-8">{children}</main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-emerald-700">GebeyaNet</h3>
            <p className="mt-2 text-sm text-slate-600">
              Privacy-protected marketplace where buyers and sellers connect safely.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Marketplace</h4>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li>Browse Listings</li>
              <li>Categories</li>
              <li>Contact Seller</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Seller</h4>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li>Create Listing</li>
              <li>Manage Requests</li>
              <li>Profile Settings</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Business Model</h4>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li>Free Listings</li>
              <li>Featured Listings</li>
              <li>Premium Seller Plans</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 px-4 py-3 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} GebeyaNet. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default Layout
