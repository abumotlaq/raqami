import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../client/src/context/AuthContext'
import { getErrorMessage } from '../../client/src/services/api'
import { ErrorState } from '../../client/src/components/ui/ErrorState'

export function SiteHeader() {
  const { user, status, logout } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    setError(null)
    setLoggingOut(true)
    try {
      await logout()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#121212]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-6" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold" aria-label="Raqami home">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-brand/40 bg-brand/15 text-cyan">R</span>
          <span>Raqami</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm text-white/75 md:flex">
          <Link className="transition hover:text-cyan" to="/">Home</Link>
          {user ? (
            <>
              <Link className="transition hover:text-cyan" to="/library">Library</Link>
              <Link className="transition hover:text-cyan" to="/orders">Orders</Link>
              {user.role === 'admin' ? (
                <>
                  <Link className="transition hover:text-cyan" to="/admin/products">Manage Products</Link>
                  <Link className="transition hover:text-cyan" to="/admin/orders">Manage Orders</Link>
                </>
              ) : null}
            </>
          ) : (
            <>
              <Link className="transition hover:text-cyan" to="/login">Sign in</Link>
              <Link className="rounded-xl border border-brand/60 bg-brand/10 px-4 py-2 text-white transition hover:bg-brand" to="/register">Create account</Link>
            </>
          )}
        </div>
        {user ? (
          <div className="flex items-center gap-3">
            <Link to="/cart" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-sm" aria-label="Shopping cart">Cart</Link>
            <button type="button" className="hidden rounded-lg px-2 py-2 text-sm text-white/65 hover:text-white md:block" disabled={status !== 'ready' || loggingOut} onClick={() => void handleLogout()}>
              {loggingOut ? 'Signing out...' : 'Sign out'}
            </button>
          </div>
        ) : (
          <Link to="/login" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-xs md:hidden">In</Link>
        )}
      </nav>
      {error ? <div className="mx-auto max-w-5xl px-4"><ErrorState message={error} /></div> : null}
    </header>
  )
}
