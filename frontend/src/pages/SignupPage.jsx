import { Link } from 'react-router-dom'

function SignupPage() {
  return (
    <div className="mx-auto max-w-md space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h1 className="text-xl font-bold sm:text-2xl">Signup</h1>
      <form className="space-y-3">
        <input type="text" placeholder="Full name" className="w-full rounded-md border border-slate-300 px-3 py-2" />
        <input type="email" placeholder="Email" className="w-full rounded-md border border-slate-300 px-3 py-2" />
        <select className="w-full rounded-md border border-slate-300 px-3 py-2">
          <option>Buyer</option>
          <option>Seller</option>
        </select>
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-md border border-slate-300 px-3 py-2"
        />
        <button className="w-full rounded-md bg-slate-900 px-4 py-2 font-medium text-white">Create account</button>
      </form>
      <p className="text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-emerald-700 hover:underline">
          Login
        </Link>
      </p>
    </div>
  )
}

export default SignupPage
