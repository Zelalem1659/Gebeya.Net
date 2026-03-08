function SellerProfilePage() {
  return (
    <div className="mx-auto max-w-xl space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h1 className="text-xl font-bold sm:text-2xl">Manage Profile</h1>
      <form className="grid gap-3">
        <input defaultValue="Mulu Worku" className="rounded-md border border-slate-300 px-3 py-2" />
        <input defaultValue="mulu@gebeyanet.com" className="rounded-md border border-slate-300 px-3 py-2" />
        <input defaultValue="+251911223344" className="rounded-md border border-slate-300 px-3 py-2" />
        <p className="rounded-md bg-slate-100 p-3 text-sm text-slate-700">
          Phone number is private in the platform and hidden from public listing pages.
        </p>
        <button className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white sm:w-auto">
          Update Profile
        </button>
      </form>
    </div>
  )
}

export default SellerProfilePage
