import { Link } from 'react-router-dom'

function LoginPage() {
  return (
    <div className="mx-auto max-w-md space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h1 className="text-xl font-bold sm:text-2xl">Login</h1>
      <form className="space-y-3">
        <input type="email" placeholder="Email" className="w-full rounded-md border border-slate-300 px-3 py-2" />
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-md border border-slate-300 px-3 py-2"
        />
        <button className="w-full rounded-md bg-slate-900 px-4 py-2 font-medium text-white">Sign in</button>
      </form>
      <p className="text-sm text-slate-600">
        No account?{' '}
        <Link to="/signup" className="font-medium text-emerald-700 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  )
}

export default LoginPage
