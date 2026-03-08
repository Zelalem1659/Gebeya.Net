import { contactRequests } from '../data/mockData'

function AdminContactRequestsPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold sm:text-3xl">Manage Contact Requests</h1>
      <div className="space-y-3">
        {contactRequests.map((request) => (
          <article key={request.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold">{request.listingTitle}</h2>
            <p className="mt-1 text-sm text-slate-600">Buyer: {request.buyerName}</p>
            <p className="mt-1 text-sm text-slate-600">Phone: {request.buyerPhone}</p>
            <p className="mt-2 text-sm text-slate-700">{request.message}</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <button className="rounded-md bg-emerald-600 px-3 py-1 text-sm font-medium text-white">Approve</button>
              <button className="rounded-md bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700">Hold</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default AdminContactRequestsPage
