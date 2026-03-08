import { contactRequests } from '../data/mockData'

function SellerContactRequestsPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Buyer Contact Requests</h1>
      <div className="space-y-3">
        {contactRequests.map((request) => (
          <article key={request.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{request.listingTitle}</h2>
              <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                {request.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">Buyer: {request.buyerName}</p>
            <p className="mt-1 text-sm text-slate-600">Buyer Phone: {request.buyerPhone}</p>
            <p className="mt-2 text-sm text-slate-700">{request.message}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default SellerContactRequestsPage
