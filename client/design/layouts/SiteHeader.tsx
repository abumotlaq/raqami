import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../src/context/AuthContext'
import { getErrorMessage } from '../../src/services/api'
import { ErrorState } from '../../src/components/ui/ErrorState'
import raqamiLogo from '../../src/assets/raqami-logo.jpeg'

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
        <Link to="/" className="flex items-center gap-2" aria-label="Raqami home">
          <img src={raqamiLogo} alt="Raqami" className="h-14 w-auto object-contain" />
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
            <Link to="/cart" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-sm" aria-label="Shopping cart">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
            </Link>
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
