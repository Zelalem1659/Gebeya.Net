import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { listings } from '../data/mockData'

function ContactSellerPage() {
  const { id } = useParams()
  const listing = useMemo(() => listings.find((item) => item.id === id), [id])
  const [submitted, setSubmitted] = useState(false)

  if (!listing) {
    return <p className="text-lg font-medium text-red-600">Listing not found.</p>
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h1 className="text-xl font-bold sm:text-2xl">Contact Seller</h1>
      <p className="text-sm text-slate-600">
        Product: <span className="font-semibold">{listing.title}</span>
      </p>
      <p className="rounded-md bg-slate-100 p-3 text-sm text-slate-700">
        Seller phone is hidden. Your request will be sent through GebeyaNet.
      </p>

      {submitted ? (
        <div className="space-y-4 rounded-md border border-emerald-200 bg-emerald-50 p-4">
          <p className="font-medium text-emerald-700">Request submitted successfully.</p>
          <Link to="/seller/requests" className="text-sm font-medium text-emerald-700 hover:underline">
            View seller request inbox demo
          </Link>
        </div>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            setSubmitted(true)
          }}
        >
          <input
            required
            placeholder="Your name"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
          />
          <input
            required
            placeholder="Your phone"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
          />
          <textarea
            required
            rows={4}
            placeholder="Message or preferred call time"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
          />
          <button className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white sm:w-auto">
            Submit Request
          </button>
        </form>
      )}
    </div>
  )
}

export default ContactSellerPage
