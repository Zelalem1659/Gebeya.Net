function SellerCreateListingPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h1 className="text-xl font-bold sm:text-2xl">Create Listing</h1>
      <p className="text-sm text-slate-600">Seller phone number is stored privately and never shown publicly.</p>
      <form className="grid gap-3">
        <input placeholder="Title" className="rounded-md border border-slate-300 px-3 py-2" />
        <textarea rows={4} placeholder="Description" className="rounded-md border border-slate-300 px-3 py-2" />
        <input type="number" placeholder="Price (ETB)" className="rounded-md border border-slate-300 px-3 py-2" />
        <input placeholder="Category" className="rounded-md border border-slate-300 px-3 py-2" />
        <input placeholder="Image URL" className="rounded-md border border-slate-300 px-3 py-2" />
        <input placeholder="Seller phone (private)" className="rounded-md border border-slate-300 px-3 py-2" />
        <button className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white sm:w-auto">
          Publish Listing
        </button>
      </form>
    </div>
  )
}

export default SellerCreateListingPage
