import { listings } from '../data/mockData'

function AdminPhonesPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold sm:text-3xl">Hidden Seller Phone Numbers</h1>
      <p className="text-sm text-slate-600">Visible only to admin/system in this privacy-protected model.</p>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="min-w-[620px] text-left text-sm sm:min-w-full">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-4 py-3">Listing</th>
              <th className="px-4 py-3">Seller</th>
              <th className="px-4 py-3">Private Phone</th>
            </tr>
          </thead>
          <tbody>
            {listings.map((listing) => (
              <tr key={listing.id} className="border-t border-slate-200">
                <td className="px-4 py-3">{listing.title}</td>
                <td className="px-4 py-3">{listing.sellerName}</td>
                <td className="px-4 py-3">{listing.sellerPhone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminPhonesPage
