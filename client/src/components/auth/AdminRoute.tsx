
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Spinner } from '../ui/Spinner'
import { ErrorState } from '../ui/ErrorState'
import { useAuth } from '../../context/AuthContext'

export function AdminRoute() {
  const { status, user, initializationError, retryInitialization } = useAuth()
  const location = useLocation()

  if (status !== 'ready') {
    if (status === 'error') {
      return (
        <ErrorState
          message={initializationError ?? 'Unable to verify your session.'}
          onRetry={retryInitialization}
        />
      )
    }

    return <Spinner />
  }

  if (!user) {
    const requestedPath = `${location.pathname}${location.search}${location.hash}`

    return (
      <Navigate
        to="/login"
        state={{ from: requestedPath }}
        replace
      />
    )
  }

  if (user.role !== 'admin') {
    return (
      <main className="raqami-shell grid flex-1 place-items-center px-4 py-16">
        <p
          className="rounded-2xl border border-red-400/20 bg-red-500/10 px-6 py-4 text-red-100"
          role="alert"
        >
          Access denied
        </p>
      </main>
    )
  }

  return <Outlet />
}
